<?php

namespace Tests\Feature;

use App\Services\PublicCatalogService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class PublicCatalogTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        config([
            'app.target' => 'player',
            'app.home_api_url' => 'https://admin.test/api/home',
            'xtream.catalog_server_url' => 'https://panel.test',
            'xtream.catalog_username' => 'vitrina',
            'xtream.catalog_password' => 'secreto-123',
        ]);
        Cache::flush();
    }

    private function fakePanel(bool $empty = false, array $webSections = []): void
    {
        $data = $empty ? [] : [
            'get_live_categories' => [
                ['category_id' => '1', 'category_name' => 'Nacionales'],
                ['category_id' => '9', 'category_name' => 'ADULTOS +18'],
            ],
            'get_vod_categories' => [['category_id' => '5', 'category_name' => 'Estrenos']],
            'get_series_categories' => [['category_id' => '7', 'category_name' => 'Anime']],
            'get_live_streams' => [
                ['stream_id' => 11, 'name' => 'America TV HD', 'stream_icon' => 'https://iptv.fastnetperu.com.pe/logos/a.png', 'category_id' => '1', 'direct_source' => 'http://x/secret.m3u8'],
                ['stream_id' => 12, 'name' => 'Canal privado', 'stream_icon' => 'https://cdn/b.png', 'category_id' => '9'],
                ['stream_id' => 13, 'name' => 'Otro canal', 'stream_icon' => 'http://inseguro/logo.png', 'category_id' => '1', 'is_adult' => '0'],
            ],
            'get_vod_streams' => [
                ['stream_id' => 21, 'name' => 'El Grinch (2018)', 'stream_icon' => 'http://image.tmdb.org/t/p/w400/g.jpg', 'rating' => '7.2', 'added' => '200', 'category_id' => '5'],
                ['stream_id' => 22, 'name' => 'Pelicula nueva', 'stream_icon' => 'https://image.tmdb.org/t/p/w400/n.jpg', 'added' => '300', 'category_id' => '5'],
                ['stream_id' => 23, 'name' => 'Titulo XXX', 'stream_icon' => 'https://image.tmdb.org/t/p/w400/x.jpg', 'added' => '400', 'category_id' => '5'],
            ],
            'get_series' => [
                ['series_id' => 31, 'name' => 'Serie uno', 'cover' => 'https://image.tmdb.org/t/p/w400/s.jpg', 'last_modified' => '100', 'category_id' => '7'],
            ],
        ];

        Http::fake([
            'panel.test/*' => fn (Request $request) => Http::response($data[$request->data()['action'] ?? ''] ?? []),
            'admin.test/*' => Http::response(['sections' => [[
                'items' => [['content_type' => 'movie', 'external_id' => '99', 'custom_title' => 'Del feed', 'custom_image' => 'https://image.tmdb.org/t/p/w400/f.jpg', 'active' => true]],
            ]], 'web_sections' => $webSections]),
        ]);
    }

    public function test_catalog_has_names_and_images_but_never_video_urls_or_credentials(): void
    {
        $this->fakePanel();

        $response = $this->getJson('/api/public/catalog')->assertOk();

        $body = $response->getContent();
        $this->assertStringNotContainsString('secreto-123', $body);
        $this->assertStringNotContainsString('vitrina', $body);
        $this->assertStringNotContainsString('m3u8', $body);
        $this->assertStringNotContainsString('direct_source', $body);
        $response->assertHeaderMissing('Set-Cookie');
        $this->assertStringContainsString('public', (string) $response->headers->get('Cache-Control'));

        $response->assertJsonPath('source', 'catalog')
            ->assertJsonPath('channels.0.name', 'America TV HD')
            ->assertJsonPath('channels.0.category', 'Nacionales');
    }

    public function test_adult_content_is_filtered_out(): void
    {
        $this->fakePanel();

        $data = $this->getJson('/api/public/catalog')->json();

        $this->assertNotContains(12, array_column($data['channels'], 'id'));
        $this->assertNotContains(23, array_column($data['movies'], 'id'));
        $this->assertSame(2, $data['counts']['movies']);
    }

    public function test_titles_are_sorted_newest_first_with_year_and_https_images(): void
    {
        $this->fakePanel();

        $data = $this->getJson('/api/public/catalog')->json();

        $this->assertSame([22, 21], array_column($data['movies'], 'id'));
        $this->assertSame('El Grinch', $data['movies'][1]['title']);
        $this->assertSame(2018, $data['movies'][1]['year']);
        $this->assertSame('https://image.tmdb.org/t/p/w400/g.jpg', $data['movies'][1]['poster']);
        // Logo en http: se descarta en vez de pasar por el proxy de imagenes.
        $this->assertNull(collect($data['channels'])->firstWhere('id', 13)['logo']);
        $this->assertArrayNotHasKey('added', $data['movies'][0]);
    }

    public function test_christmas_row_uses_real_catalog_titles(): void
    {
        $this->fakePanel();

        $data = $this->getJson('/api/public/catalog')->json();

        $this->assertSame([21], array_column($data['seasonal'], 'id'));
    }

    public function test_panel_is_queried_once_and_then_served_from_cache(): void
    {
        $this->fakePanel();

        $this->getJson('/api/public/catalog')->assertOk();
        $this->getJson('/api/public/catalog')->assertOk();

        Http::assertSentCount(7); // 6 consultas al panel + el feed del inicio, solo la primera vez
    }

    public function test_falls_back_to_curated_feed_when_panel_returns_nothing(): void
    {
        $this->fakePanel(empty: true);

        $this->getJson('/api/public/catalog')
            ->assertOk()
            ->assertJsonPath('source', 'feed')
            ->assertJsonPath('movies.0.title', 'Del feed');
    }

    public function test_never_uses_a_logged_in_customer_line(): void
    {
        config(['xtream.catalog_username' => null, 'xtream.catalog_password' => null]);
        $this->fakePanel();

        $this->withSession(['iptv.server_url' => 'https://panel.test', 'iptv.username' => 'cliente', 'iptv.password' => 'clave-cliente'])
            ->getJson('/api/public/catalog')
            ->assertOk()
            ->assertJsonPath('source', 'feed');

        Http::assertNotSent(fn (Request $request) => str_contains($request->url(), 'panel.test'));
    }

    public function test_admin_chosen_channels_replace_the_full_list_in_their_order(): void
    {
        $this->fakePanel(webSections: [[
            'content_type' => 'live',
            'items' => [
                ['content_type' => 'live', 'external_id' => '13', 'custom_title' => 'Otro canal', 'custom_image' => 'https://cdn.test/otro.png', 'active' => true],
                ['content_type' => 'live', 'external_id' => '11', 'custom_title' => 'America TV HD', 'custom_image' => null, 'active' => true],
                ['content_type' => 'live', 'external_id' => '77', 'custom_title' => 'Canal XXX', 'active' => true],
            ],
        ]]);

        $data = $this->getJson('/api/public/catalog')->json();

        $this->assertTrue($data['curated']);
        $this->assertSame([13, 11], array_column($data['channels'], 'id'));
        $this->assertSame('Nacionales', $data['channels'][1]['category']);
        // Sin imagen propia, usa el logo del catalogo.
        $this->assertSame('https://iptv.fastnetperu.com.pe/logos/a.png', $data['channels'][1]['logo']);
        $this->assertSame(2, $data['counts']['channels']);
    }

    public function test_service_result_matches_endpoint(): void
    {
        $this->fakePanel();

        $this->assertSame('catalog', app(PublicCatalogService::class)->get()['source']);
    }
}
