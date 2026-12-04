<?php

namespace Tests\Feature;

use App\Models\DemoTrial;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DemoTrialTest extends TestCase
{
    use RefreshDatabase;

    public function test_demo_spa_page_loads_successfully(): void
    {
        $response = $this->get('/demo');
        $response->assertStatus(200);
    }

    public function test_user_can_start_one_time_free_demo_with_valid_email(): void
    {
        $response = $this->postJson('/api/demo/start', [
            'email' => 'guru.slb@example.com',
            'name' => 'Ibu Sari',
        ]);

        $response->assertStatus(201)
            ->assertJson([
                'success' => true,
                'resumed' => false,
                'data' => [
                    'email' => 'guru.slb@example.com',
                    'name' => 'Ibu Sari',
                ],
            ])
            ->assertJsonStructure([
                'data' => ['email', 'name', 'session_token'],
            ]);

        $this->assertDatabaseHas('demo_trials', [
            'email' => 'guru.slb@example.com',
            'completed_at' => null,
        ]);
    }

    public function test_demo_start_requires_valid_email(): void
    {
        $this->postJson('/api/demo/start', ['email' => ''])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['email']);

        $this->postJson('/api/demo/start', ['email' => 'bukan-email'])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_completed_email_cannot_reuse_free_demo(): void
    {
        $start = $this->postJson('/api/demo/start', [
            'email' => 'Rina@School.id',
        ]);
        $start->assertStatus(201);
        $token = $start->json('data.session_token');

        // Resuming before completion works
        $resume = $this->postJson('/api/demo/start', [
            'email' => 'rina@school.id',
        ]);
        $resume->assertStatus(200)
            ->assertJson([
                'success' => true,
                'resumed' => true,
                'data' => [
                    'session_token' => $token,
                ],
            ]);

        // Complete the demo
        $complete = $this->postJson('/api/demo/complete', [
            'session_token' => $token,
            'questions_answered' => 3,
            'correct_answers' => 3,
            'preferred_mode' => 'large-button',
        ]);
        $complete->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [
                    'email' => 'rina@school.id',
                    'questions_answered' => 3,
                    'correct_answers' => 3,
                ],
            ]);

        // Status should report inactive & already_used
        $this->getJson('/api/demo/status?token=' . $token)
            ->assertStatus(200)
            ->assertJson([
                'active' => false,
                'already_used' => true,
            ]);

        // Trying again with same email (different casing) is blocked with 403
        $retry = $this->postJson('/api/demo/start', [
            'email' => 'RINA@school.id',
        ]);
        $retry->assertStatus(403)
            ->assertJson([
                'success' => false,
                'already_used' => true,
            ]);

        $this->assertNotNull(DemoTrial::where('email', 'rina@school.id')->first()->completed_at);
    }
}
