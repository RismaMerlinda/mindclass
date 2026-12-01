<?php

namespace Tests\Feature;

use App\Models\ContactMessage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ContactMessageTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_submit_contact_message_successfully(): void
    {
        $payload = [
            'name' => 'Budi Pratama',
            'email' => 'budi@example.com',
            'subject' => 'Pertanyaan Implementasi MINDCLASS di SLB',
            'message' => 'Halo tim MINDCLASS, kami tertarik untuk menerapkan metode pembelajaran adaptif untuk siswa Cerebral Palsy di sekolah kami.',
        ];

        $response = $this->postJson('/api/contact-messages', $payload);

        $response->assertStatus(201)
                 ->assertJson([
                     'success' => true,
                 ])
                 ->assertJsonStructure([
                     'success',
                     'message',
                     'data' => [
                         'id',
                         'name',
                         'email',
                         'subject',
                         'created_at',
                     ],
                 ]);

        $this->assertDatabaseHas('contact_messages', [
            'name' => 'Budi Pratama',
            'email' => 'budi@example.com',
            'subject' => 'Pertanyaan Implementasi MINDCLASS di SLB',
        ]);
    }

    public function test_validation_fails_when_fields_are_missing(): void
    {
        $response = $this->postJson('/api/contact-messages', []);

        $response->assertStatus(422)
                 ->assertJson([
                     'success' => false,
                 ])
                 ->assertJsonValidationErrors(['name', 'email', 'subject', 'message']);
    }

    public function test_validation_fails_with_invalid_email(): void
    {
        $payload = [
            'name' => 'Budi',
            'email' => 'not-an-email',
            'subject' => 'Valid Subject',
            'message' => 'Ini adalah pesan yang cukup panjang untuk lulus validasi panjang.',
        ];

        $response = $this->postJson('/api/contact-messages', $payload);

        $response->assertStatus(422)
                 ->assertJsonValidationErrors(['email']);
    }
}
