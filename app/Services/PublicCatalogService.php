<?php

namespace App\Services;

use App\Models\AppSetting;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;
use Throwable;

/**
 * Catalogo de vitrina para la pagina publica (sin login): canales, peliculas y series con nombre, imagen y
 * categoria. Nunca incluye URLs de video ni credenciales. Se arma con la linea de catalogo del admin
 * (nunca con la sesion de un cliente) y se guarda en cache: el panel se consulta a lo mucho cada 6 horas.
 */
class PublicCatalogService
{
    public const CACHE_KEY = 'public.catalog.v1';

    // Categorias y titulos que nunca se muestran en la pagina publica.
    private const ADULT = '/\b(adult[oa]s?|adults?|xxx|porn\w*|er[oó]tic\w*|playboy|hustler|venus|sexy|hot\s?tv)\b|\+\s?18|18\s?\+/iu';

    // Titulos de temporada para la fila navidena (se buscan en el catalogo real, no se inventan).
    private const CHRISTMAS = '/navidad|navide|christmas|xmas|grinch|santa\s?cl|pap[aá]\s?noel|nochebuena|reyes\s?magos|polar\s?express|pobre\s?angelito|home\s?alone|\bklaus\b|\belf\b/iu';

    private const MOVIES_LIMIT = 30;
    private const SERIES_LIMIT = 30;
    private const SEASONAL_LIMIT = 20;
    private const CHANNELS_LIMIT = 400;

    public function __construct(private readonly XtreamService $xtream)
    {
    }

    /**
     * Catalogo listo para la web. Con la linea de catalogo configurada se refresca en segundo plano cada 6 horas
     * (mientras tanto se sirve la copia anterior, hasta 24 h). Sin linea, o si el panel falla, solo el feed curado.
     */
    public function get(): array
    {
        if ($this->credentials()) {
            try {
                return Cache::flexible(self::CACHE_KEY, [now()->addHours(6), now()->addHours(24)], fn () => $this->build());
            } catch (Throwable $e) {
                Log::warning('Catalogo publico no disponible: ' . $e->getMessage());
            }
        }

        return Cache::remember(self::CACHE_KEY . '.feed', now()->addMinutes(5), fn () => $this->fromFeed());
    }

    private function build(): array
    {
        [$url, $user, $pass] = $this->credentials();

        $liveCats = $this->categoryNames($this->xtream->getLiveCategories($url, $user, $pass));
        $vodCats = $this->categoryNames($this->xtream->getVodCategories($url, $user, $pass));
        $seriesCats = $this->categoryNames($this->xtream->getSeriesCategories($url, $user, $pass));

        $live = $this->xtream->getLiveStreams($url, $user, $pass);
        $vod = $this->xtream->getVodStreams($url, $user, $pass);
        $series = $this->xtream->getSeries($url, $user, $pass);

        // Si el panel no respondio nada, no se guarda un catalogo vacio por 6 horas.
        if (! $live && ! $vod && ! $series) {
            throw new RuntimeException('el panel no devolvio contenido');
        }

        $channels = collect($live)
            ->filter(fn ($c) => is_array($c) && $this->isPublic($c, $liveCats))
            ->map(fn ($c) => [
                'id' => (int) ($c['stream_id'] ?? 0),
                'name' => $this->cleanName((string) ($c['name'] ?? '')),
                'logo' => $this->image($c['stream_icon'] ?? null),
                'category' => $liveCats[(string) ($c['category_id'] ?? '')] ?? null,
            ])
            ->filter(fn ($c) => $c['id'] && $c['name'] !== '')
            ->take(self::CHANNELS_LIMIT)
            ->values();

        $movies = collect($vod)
            ->filter(fn ($m) => is_array($m) && $this->isPublic($m, $vodCats))
            ->map(fn ($m) => $this->title($m, 'movie', $vodCats))
            ->filter(fn ($m) => $m['id'] && $m['title'] !== '');

        $shows = collect($series)
            ->filter(fn ($s) => is_array($s) && $this->isPublic($s, $seriesCats))
            ->map(fn ($s) => $this->title($s, 'series', $seriesCats))
            ->filter(fn ($s) => $s['id'] && $s['title'] !== '');

        $newest = fn ($items, $limit) => $items->sortByDesc('added')->filter(fn ($i) => $i['poster'])->take($limit)->values();
        $seasonal = $movies->merge($shows)
            ->filter(fn ($i) => $i['poster'] && preg_match(self::CHRISTMAS, $i['title']))
            ->sortByDesc('added')
            ->take(self::SEASONAL_LIMIT)
            ->values();

        // Canales de demostracion elegidos en el admin (seccion web-...); se completan con su categoria real.
        $byId = $channels->keyBy('id');
        $curated = collect($this->curatedChannels())->map(fn ($c) => [
            'id' => $c['id'],
            'name' => $c['name'],
            'logo' => $c['logo'] ?: ($byId[$c['id']]['logo'] ?? null),
            'category' => $byId[$c['id']]['category'] ?? null,
        ]);

        return [
            'source' => 'catalog',
            'updated_at' => now()->toIso8601String(),
            'counts' => ['channels' => $channels->count(), 'movies' => $movies->count(), 'series' => $shows->count()],
            'curated' => $curated->isNotEmpty(),
            'channels' => $curated->isNotEmpty() ? $curated->values()->all() : $channels->all(),
            'movies' => $newest($movies, self::MOVIES_LIMIT)->map(fn ($m) => $this->publicTitle($m))->all(),
            'series' => $newest($shows, self::SERIES_LIMIT)->map(fn ($s) => $this->publicTitle($s))->all(),
            'seasonal' => $seasonal->map(fn ($i) => $this->publicTitle($i))->all(),
            'featured' => $this->featured(),
        ];
    }

    /** Sin linea de catalogo: lo que el admin publico en el inicio (banners y secciones). */
    private function fromFeed(): array
    {
        $feed = $this->feed();
        $byType = ['live' => [], 'movie' => [], 'series' => []];

        $curated = $this->curatedChannels($feed);
        if ($curated) {
            foreach ($curated as $channel) {
                $byType['live'][$channel['id']] = $channel + ['category' => null];
            }
        }

        foreach (($feed['sections'] ?? []) as $section) {
            foreach (($section['items'] ?? []) as $item) {
                $type = strtolower((string) ($item['content_type'] ?? ''));
                if (! isset($byType[$type]) || empty($item['active'] ?? true) || ($type === 'live' && $curated)) {
                    continue;
                }
                $name = (string) ($item['custom_title'] ?? $item['title'] ?? '');
                $image = $this->image($item['custom_image'] ?? null);
                $id = (int) ($item['external_id'] ?? 0);
                if (! $id || $name === '') {
                    continue;
                }
                $byType[$type][$id] = $type === 'live'
                    ? ['id' => $id, 'name' => $this->cleanName($name), 'logo' => $image, 'category' => null]
                    : ['id' => $id, 'type' => $type, 'title' => $name, 'poster' => $image, 'year' => null, 'rating' => null, 'genre' => null];
            }
        }

        return [
            'source' => 'feed',
            'updated_at' => now()->toIso8601String(),
            'counts' => ['channels' => count($byType['live']), 'movies' => count($byType['movie']), 'series' => count($byType['series'])],
            'curated' => (bool) $curated,
            'channels' => array_values($byType['live']),
            'movies' => array_values($byType['movie']),
            'series' => array_values($byType['series']),
            'seasonal' => [],
            'featured' => $this->featured($feed),
        ];
    }

    /**
     * Canales de demostracion elegidos a mano en el admin: secciones solo web (slug "web-...") de tipo en vivo,
     * en su orden. Vacio si no hay ninguna.
     */
    private function curatedChannels(?array $feed = null): array
    {
        $feed ??= $this->feed();

        return collect($feed['web_sections'] ?? [])
            ->filter(fn ($s) => is_array($s) && strtolower((string) ($s['content_type'] ?? '')) === 'live')
            ->flatMap(fn ($s) => $s['items'] ?? [])
            ->filter(fn ($i) => is_array($i) && ($i['active'] ?? true) && strtolower((string) ($i['content_type'] ?? 'live')) === 'live')
            ->map(fn ($i) => [
                'id' => (int) ($i['external_id'] ?? 0),
                'name' => $this->cleanName((string) ($i['custom_title'] ?? $i['title'] ?? '')),
                'logo' => $this->image($i['custom_image'] ?? null),
            ])
            ->filter(fn ($c) => $c['id'] && $c['name'] !== '' && ! preg_match(self::ADULT, $c['name']))
            ->unique('id')
            ->values()
            ->all();
    }

    /** Destacados para el banner: los del feed del admin (ya tienen imagen elegida a mano). */
    private function featured(?array $feed = null): array
    {
        $feed ??= $this->feed();

        return collect($feed['movie_banners'] ?? [])
            ->merge($feed['banners'] ?? [])
            ->filter(fn ($b) => is_array($b) && ($b['active'] ?? true) && in_array($b['content_type'] ?? null, ['movie', 'series', 'live'], true))
            ->map(fn ($b) => [
                'id' => (int) ($b['external_id'] ?? 0),
                'type' => $b['content_type'] === 'live' ? 'live' : (string) $b['content_type'],
                'title' => (string) ($b['title'] ?? ''),
                'subtitle' => $b['subtitle'] ?? $b['detail_text'] ?? null,
                'image' => $this->image($b['image_url'] ?? null),
            ])
            ->filter(fn ($b) => $b['id'] && $b['title'] !== '' && $b['image'])
            ->take(8)
            ->values()
            ->all();
    }

    private function feed(): array
    {
        $url = (string) config('app.home_api_url');
        if ($url === '') {
            return [];
        }

        try {
            // Misma clave y formato que el inicio de la app: comparten la copia.
            return Cache::remember('home.feed', now()->addSeconds(60), function () use ($url): array {
                $response = Http::timeout(6)->acceptJson()->get($url);
                if (! $response->successful() || ! is_array($response->json())) {
                    throw new RuntimeException('respuesta invalida del inicio');
                }

                return $response->json();
            });
        } catch (Throwable) {
            return [];
        }
    }

    private function title(array $item, string $type, array $categories): array
    {
        $raw = (string) ($item['name'] ?? $item['title'] ?? '');
        preg_match('/\((19|20)\d{2}\)/', $raw, $year);
        $releaseYear = $year ? (int) trim($year[0], '()') : (int) substr((string) ($item['year'] ?? $item['releaseDate'] ?? $item['release_date'] ?? ''), 0, 4);
        $rating = (float) ($item['rating'] ?? 0);

        return [
            'id' => (int) ($type === 'series' ? ($item['series_id'] ?? 0) : ($item['stream_id'] ?? 0)),
            'type' => $type,
            'title' => $this->cleanName((string) preg_replace('/\s*\((19|20)\d{2}\)\s*/', ' ', $raw)),
            'poster' => $this->image($type === 'series' ? ($item['cover'] ?? null) : ($item['stream_icon'] ?? null)),
            'year' => $releaseYear >= 1900 ? $releaseYear : null,
            'rating' => $rating > 0 ? round(min($rating, 10), 1) : null,
            'genre' => $categories[(string) ($item['category_id'] ?? '')] ?? null,
            'added' => (int) ($item['added'] ?? $item['last_modified'] ?? 0),
        ];
    }

    /** Lo que se publica de cada titulo (sin la fecha interna de carga). */
    private function publicTitle(array $item): array
    {
        unset($item['added']);

        return $item;
    }

    private function isPublic(array $item, array $categories): bool
    {
        if (in_array((string) ($item['is_adult'] ?? '0'), ['1', 'true'], true)) {
            return false;
        }
        $category = (string) ($categories[(string) ($item['category_id'] ?? '')] ?? '');
        $name = (string) ($item['name'] ?? $item['title'] ?? '');

        return ! preg_match(self::ADULT, $category . ' ' . $name);
    }

    private function categoryNames(array $categories): array
    {
        return collect($categories)
            ->filter(fn ($c) => is_array($c) && isset($c['category_id']))
            ->mapWithKeys(fn ($c) => [(string) $c['category_id'] => $this->cleanName((string) ($c['category_name'] ?? ''))])
            ->all();
    }

    private function cleanName(string $name): string
    {
        return trim((string) preg_replace('/\s+/u', ' ', $name));
    }

    /**
     * Solo imagenes https (la pagina es https). Las de TMDB en http se pasan a https; el resto en http se descarta
     * para no cargarlas por el proxy de imagenes del servidor.
     */
    private function image(mixed $url): ?string
    {
        $url = trim((string) $url);
        if ($url === '') {
            return null;
        }
        if (preg_match('#^http://image\.tmdb\.org/#i', $url)) {
            $url = 'https://' . substr($url, 7);
        }

        return str_starts_with(strtolower($url), 'https://') ? $url : null;
    }

    /**
     * Linea de catalogo del admin (ajustes del panel o .env). A proposito NO usa la sesion: el resultado se
     * comparte con todos los visitantes.
     *
     * @return array{0:string,1:string,2:string}|null
     */
    private function credentials(): ?array
    {
        $settings = [];
        try {
            $settings = AppSetting::query()
                ->whereIn('key', ['catalog_server_url', 'catalog_username', 'catalog_password'])
                ->pluck('value', 'key')
                ->all();
        } catch (Throwable) {
            // Sin base de datos se usa el .env.
        }

        $values = [
            trim((string) (($settings['catalog_server_url'] ?? null) ?: config('xtream.catalog_server_url') ?: config('xtream.server_url'))),
            trim((string) (($settings['catalog_username'] ?? null) ?: config('xtream.catalog_username'))),
            trim((string) (($settings['catalog_password'] ?? null) ?: config('xtream.catalog_password'))),
        ];

        return $values[0] !== '' && $values[1] !== '' && $values[2] !== '' ? $values : null;
    }
}
