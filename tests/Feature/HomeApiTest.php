<?php

namespace Tests\Feature;

use App\Models\AppSetting;
use App\Models\HomeSection;
use App\Models\HomeSectionItem;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class HomeApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        config(['app.target' => 'player']);
    }

    public function test_catalog_line_credentials_and_secrets_are_never_published(): void
    {
        foreach ([
            'catalog_server_url' => 'https://panel.test',
            'catalog_username' => 'vitrina',
            'catalog_password' => 'secreto-123',
            'some_api_key' => 'k-999',
            'app_name' => 'Fastnet Player',
        ] as $key => $value) {
            AppSetting::create(['key' => $key, 'value' => $value, 'type' => 'string']);
        }

        $response = $this->getJson('/api/home')->assertOk();

        $this->assertStringNotContainsString('secreto-123', $response->getContent());
        $this->assertStringNotContainsString('vitrina', $response->getContent());
        $this->assertStringNotContainsString('k-999', $response->getContent());
        $response->assertJsonPath('settings.app_name', 'Fastnet Player')
            ->assertJsonMissingPath('settings.catalog_username')
            ->assertJsonMissingPath('settings.catalog_password');
    }

    public function test_web_only_sections_are_kept_out_of_the_app_sections(): void
    {
        $app = HomeSection::create(['title' => 'Canales favoritos', 'slug' => 'canales-favoritos', 'type' => 'manual', 'content_type' => 'live', 'layout' => 'carousel', 'position' => 1, 'active' => true]);
        $web = HomeSection::create(['title' => 'Canales exclusivos', 'slug' => 'web-canales-exclusivos', 'type' => 'manual', 'content_type' => 'live', 'layout' => 'carousel', 'position' => 2, 'active' => true]);
        HomeSectionItem::create(['section_id' => $web->id, 'content_type' => 'live', 'external_id' => '115', 'custom_title' => 'DSPORTS HD', 'position' => 0, 'active' => true]);

        $response = $this->getJson('/api/home')->assertOk();

        $this->assertSame([$app->id], array_column($response->json('sections'), 'id'));
        $this->assertSame([$web->id], array_column($response->json('web_sections'), 'id'));
        $response->assertJsonPath('web_sections.0.items.0.custom_title', 'DSPORTS HD');
    }
}
