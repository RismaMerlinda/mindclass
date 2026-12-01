<?php

namespace Tests\Feature;

use App\Models\School;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_teacher_can_register_successfully(): void
    {
        $payload = [
            'name' => 'Pak Ahmad Dahlan, S.Pd.',
            'email' => 'ahmad.guru@slb-mandiri.sch.id',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
            'school_name' => 'SLB Negeri 1 Pembina',
            'phone_number' => '08123456789',
        ];

        $response = $this->postJson('/api/auth/register-teacher', $payload);

        $response->assertStatus(201)
            ->assertJson([
                'success' => true,
                'redirect_url' => '/teacher/dashboard',
            ])
            ->assertJsonPath('user.role', 'teacher')
            ->assertJsonPath('user.email', 'ahmad.guru@slb-mandiri.sch.id');

        $this->assertDatabaseHas('users', [
            'name' => 'Pak Ahmad Dahlan, S.Pd.',
            'email' => 'ahmad.guru@slb-mandiri.sch.id',
            'role' => 'teacher',
        ]);

        $this->assertDatabaseHas('schools', [
            'name' => 'SLB Negeri 1 Pembina',
        ]);

        $this->assertAuthenticated();
    }

    public function test_registration_fails_with_duplicate_email(): void
    {
        User::factory()->create([
            'email' => 'existing@school.sch.id',
            'role' => 'teacher',
        ]);

        $payload = [
            'name' => 'Guru Lain',
            'email' => 'existing@school.sch.id',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
            'school_name' => 'SLB Jaya',
        ];

        $response = $this->postJson('/api/auth/register-teacher', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_registration_fails_when_passwords_do_not_match(): void
    {
        $payload = [
            'name' => 'Guru Baru',
            'email' => 'baru@school.sch.id',
            'password' => 'Password123!',
            'password_confirmation' => 'DifferentPassword!',
            'school_name' => 'SLB Jaya',
        ];

        $response = $this->postJson('/api/auth/register-teacher', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['password']);
    }

    public function test_public_registration_cannot_create_student_role(): void
    {
        $payload = [
            'name' => 'Siswa Mencoba Daftar',
            'email' => 'siswa@test.com',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
            'school_name' => 'SLB 1',
            'role' => 'student', // Trying to inject student role
        ];

        $response = $this->postJson('/api/auth/register-teacher', $payload);

        $response->assertStatus(201);

        // Crucial security check: Must still be forced to teacher, never student
        $this->assertDatabaseHas('users', [
            'email' => 'siswa@test.com',
            'role' => 'teacher',
        ]);
    }

    public function test_teacher_can_login_and_gets_teacher_dashboard_redirect(): void
    {
        $user = User::factory()->create([
            'email' => 'guru@mindclass.id',
            'password' => 'Secret123!',
            'role' => 'teacher',
        ]);

        $response = $this->postJson('/api/auth/login', [
            'email' => 'guru@mindclass.id',
            'password' => 'Secret123!',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'redirect_url' => '/teacher/dashboard',
            ])
            ->assertJsonPath('user.role', 'teacher');

        $this->assertAuthenticatedAs($user);
    }

    public function test_student_can_login_and_gets_student_learning_redirect(): void
    {
        $student = User::factory()->create([
            'email' => 'bima.siswa@mindclass.id',
            'password' => 'StudentPass123',
            'role' => 'student',
        ]);

        $response = $this->postJson('/api/auth/login', [
            'email' => 'bima.siswa@mindclass.id',
            'password' => 'StudentPass123',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'redirect_url' => '/student/learning',
            ])
            ->assertJsonPath('user.role', 'student');

        $this->assertAuthenticatedAs($student);
    }

    public function test_login_fails_with_invalid_password(): void
    {
        User::factory()->create([
            'email' => 'guru@mindclass.id',
            'password' => 'CorrectPassword123',
        ]);

        $response = $this->postJson('/api/auth/login', [
            'email' => 'guru@mindclass.id',
            'password' => 'WrongPassword',
        ]);

        $response->assertStatus(422)
            ->assertJson([
                'success' => false,
            ]);

        $this->assertGuest();
    }

    public function test_forgot_password_generates_token(): void
    {
        $user = User::factory()->create([
            'email' => 'resetme@mindclass.id',
        ]);

        $response = $this->postJson('/api/auth/forgot-password', [
            'email' => 'resetme@mindclass.id',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
            ]);

        $this->assertDatabaseHas('password_reset_tokens', [
            'email' => 'resetme@mindclass.id',
        ]);
    }

    public function test_reset_password_updates_password_successfully(): void
    {
        $user = User::factory()->create([
            'email' => 'updatepass@mindclass.id',
            'password' => 'OldPassword123',
        ]);

        $token = 'test-token-string-123456';
        DB::table('password_reset_tokens')->insert([
            'email' => 'updatepass@mindclass.id',
            'token' => Hash::make($token),
            'created_at' => now(),
        ]);

        $response = $this->postJson('/api/auth/reset-password', [
            'token' => $token,
            'email' => 'updatepass@mindclass.id',
            'password' => 'NewSecurePassword123!',
            'password_confirmation' => 'NewSecurePassword123!',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
            ]);

        // Verify password updated in DB
        $user->refresh();
        $this->assertTrue(Hash::check('NewSecurePassword123!', $user->password));

        // Token should be consumed and deleted
        $this->assertDatabaseMissing('password_reset_tokens', [
            'email' => 'updatepass@mindclass.id',
        ]);
    }

    public function test_user_can_logout(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $response = $this->postJson('/api/auth/logout');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
            ]);

        $this->assertGuest();
    }
}
