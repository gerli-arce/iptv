<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Services\PublicCatalogService;
use Illuminate\Http\JsonResponse;

class PublicCatalogController extends Controller
{
    /**
     * Vitrina de la pagina publica. Se puede guardar en el navegador y en un CDN (Cloudflare) unos minutos:
     * el contenido es el mismo para todos y asi casi no llega al servidor.
     */
    public function show(PublicCatalogService $catalog): JsonResponse
    {
        return response()
            ->json($catalog->get())
            ->header('Cache-Control', 'public, max-age=300, s-maxage=900, stale-while-revalidate=3600');
    }
}
