<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AppSetting;
use App\Models\Banner;
use App\Models\HomeSection;
use Illuminate\Http\JsonResponse;

class HomeController extends Controller
{
    /** Ajustes que nunca salen en el JSON publico: credenciales de la linea de catalogo y cualquier secreto. */
    private const PRIVATE_SETTINGS = '/^catalog_(username|password)$|password|secret|token|api_?key/i';

    /** Secciones solo para la pagina web (vitrina publica): su slug empieza con "web-". Las apps no las reciben. */
    private const WEB_PREFIX = 'web-';

    public function index(): JsonResponse
    {
        $moment = now();

        $banners = Banner::query()
            ->visible($moment)
            ->orderBy("position")
            ->get();

        $sections = HomeSection::query()
            ->where("active", true)
            ->orderBy("position")
            ->with([
                "items" => fn ($query) => $query->visible($moment)->orderBy("position"),
            ])
            ->get();

        [$webSections, $sections] = $sections->partition(
            fn (HomeSection $section) => str_starts_with((string) $section->slug, self::WEB_PREFIX)
        );

        $settings = AppSetting::query()
            ->orderBy("key")
            ->get()
            ->reject(fn (AppSetting $setting) => preg_match(self::PRIVATE_SETTINGS, (string) $setting->key))
            ->mapWithKeys(fn (AppSetting $setting) => [
                $setting->key => $setting->typedValue(),
            ]);

        return response()->json([
            "banners" => $banners,
            "sections" => $sections->values(),
            "web_sections" => $webSections->values(),
            "settings" => $settings,
        ]);
    }
}
