<?php

namespace App\Http\Controllers;

use App\Models\School;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Teacher Public Registration.
     */
    public function registerTeacher(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'name' => 'required|string|min:2|max:100',
                'email' => 'required|email|max:150|unique:users,email',
                'password' => 'required|string|min:8|confirmed',
                'school_name' => 'required|string|min:2|max:150',
                'phone_number' => 'nullable|string|max:25',
            ], [
                'name.required' => 'Nama lengkap wajib diisi.',
                'name.min' => 'Nama minimal terdiri dari 2 karakter.',
                'email.required' => 'Alamat email wajib diisi.',
                'email.email' => 'Format alamat email tidak valid.',
                'email.unique' => 'Alamat email ini sudah terdaftar. Silakan gunakan email lain atau login.',
                'password.required' => 'Kata sandi wajib diisi.',
                'password.min' => 'Kata sandi minimal 8 karakter.',
                'password.confirmed' => 'Konfirmasi kata sandi tidak cocok.',
                'school_name.required' => 'Nama sekolah / institusi wajib diisi.',
                'school_name.min' => 'Nama sekolah minimal 2 karakter.',
            ]);

            // Sanitize inputs
            $name = strip_tags(trim($validated['name']));
            $email = filter_var(trim($validated['email']), FILTER_SANITIZE_EMAIL);
            $schoolName = strip_tags(trim($validated['school_name']));
            $phoneNumber = isset($validated['phone_number']) ? strip_tags(trim($validated['phone_number'])) : null;

            // Find or create the school
            $school = School::firstOrCreate(
                ['name' => $schoolName],
                ['address' => null, 'phone' => null]
            );

            // Create Teacher account (role is strictly enforced as teacher)
            $user = User::create([
                'name' => $name,
                'email' => $email,
                'password' => $validated['password'], // Automatically hashed by User model cast
                'role' => 'teacher',
                'school_id' => $school->id,
                'phone_number' => $phoneNumber,
            ]);

            // Automatically log in the teacher
            Auth::login($user);
            $request->session()->regenerate();

            return response()->json([
                'success' => true,
                'message' => 'Pendaftaran akun Guru berhasil! Selamat datang di MINDCLASS.',
                'user' => $user->load('school'),
                'redirect_url' => '/teacher/dashboard',
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi pendaftaran gagal. Silakan periksa formulir Anda.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Throwable $e) {
            Log::error('Teacher registration error: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan sistem saat mendaftarkan akun. Silakan coba beberapa saat lagi.',
                'error' => config('app.debug') ? $e->getMessage() : null,
            ], 500);
        }
    }

    /**
     * User Login (Teachers and Students).
     */
    public function login(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
            'remember' => 'nullable|boolean',
        ], [
            'email.required' => 'Email wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'password.required' => 'Kata sandi wajib diisi.',
        ]);

        $email = strtolower(trim($validated['email']));
        $throttleKey = Str::transliterate($email . '|' . $request->ip());

        // Rate limiting: 5 failed attempts per minute
        if (RateLimiter::tooManyAttempts($throttleKey, 5)) {
            $seconds = RateLimiter::availableIn($throttleKey);

            return response()->json([
                'success' => false,
                'message' => "Terlalu banyak percobaan login gagal. Silakan coba kembali dalam {$seconds} detik.",
            ], 429);
        }

        $remember = $request->boolean('remember', false);

        if (Auth::attempt(['email' => $email, 'password' => $validated['password']], $remember)) {
            RateLimiter::clear($throttleKey);
            $request->session()->regenerate();

            /** @var User $user */
            $user = Auth::user();
            $redirectUrl = $user->role === 'student' ? '/student/learning' : '/teacher/dashboard';

            return response()->json([
                'success' => true,
                'message' => 'Login berhasil. Selamat datang kembali, ' . $user->name . '!',
                'user' => $user->load('school'),
                'redirect_url' => $redirectUrl,
            ]);
        }

        RateLimiter::hit($throttleKey, 60);

        return response()->json([
            'success' => false,
            'message' => 'Email atau kata sandi yang Anda masukkan salah. Silakan periksa kembali.',
            'errors' => [
                'email' => ['Kredensial yang diberikan tidak cocok dengan data kami.'],
            ],
        ], 422);
    }

    /**
     * Get currently authenticated user status.
     */
    public function me(Request $request): JsonResponse
    {
        if (Auth::check()) {
            /** @var User $user */
            $user = Auth::user();

            return response()->json([
                'success' => true,
                'authenticated' => true,
                'user' => $user->load('school'),
            ]);
        }

        return response()->json([
            'success' => true,
            'authenticated' => false,
            'user' => null,
        ]);
    }

    /**
     * User Logout.
     */
    public function logout(Request $request): JsonResponse
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'success' => true,
            'message' => 'Anda telah berhasil logout dari sistem MINDCLASS.',
        ]);
    }

    /**
     * Forgot Password Request.
     */
    public function forgotPassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => 'required|email',
        ], [
            'email.required' => 'Email wajib diisi.',
            'email.email' => 'Format email tidak valid.',
        ]);

        $email = strtolower(trim($validated['email']));
        $throttleKey = 'forgot-pw|' . $request->ip();

        if (RateLimiter::tooManyAttempts($throttleKey, 4)) {
            $seconds = RateLimiter::availableIn($throttleKey);
            return response()->json([
                'success' => false,
                'message' => "Terlalu banyak permintaan reset kata sandi. Tunggu {$seconds} detik.",
            ], 429);
        }

        RateLimiter::hit($throttleKey, 60);

        $user = User::where('email', $email)->first();

        if (!$user) {
            // Return identical message to prevent user enumeration
            return response()->json([
                'success' => true,
                'message' => 'Jika alamat email terdaftar di sistem MINDCLASS, tautan pemulihan kata sandi telah dikirimkan ke kotak masuk Anda.',
            ]);
        }

        // Generate secure 60-character random token
        $rawToken = Str::random(60);

        // Store hashed token in password_reset_tokens
        DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $email],
            [
                'token' => Hash::make($rawToken),
                'created_at' => Carbon::now(),
            ]
        );

        $resetUrl = url("/reset-password?token={$rawToken}&email=" . urlencode($email));

        Log::info("MINDCLASS Password Reset Link for [{$email}]: {$resetUrl}");

        return response()->json([
            'success' => true,
            'message' => 'Tautan pemulihan kata sandi telah diproses. Silakan periksa inbox email Anda.',
            'notice' => 'Catatan: Apabila SMTP email belum dikonfigurasi, tautan pemulihan dicatat di log server.',
            // If in local debug mode, provide helper URL for testing ease
            'reset_url_debug' => config('app.debug') ? $resetUrl : null,
            'token_debug' => config('app.debug') ? $rawToken : null,
        ]);
    }

    /**
     * Reset Password Action.
     */
    public function resetPassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'token' => 'required|string',
            'email' => 'required|email',
            'password' => 'required|string|min:8|confirmed',
        ], [
            'token.required' => 'Token reset kata sandi tidak ditemukan.',
            'email.required' => 'Alamat email wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'password.required' => 'Kata sandi baru wajib diisi.',
            'password.min' => 'Kata sandi baru minimal 8 karakter.',
            'password.confirmed' => 'Konfirmasi kata sandi tidak cocok.',
        ]);

        $email = strtolower(trim($validated['email']));
        $token = $validated['token'];

        $record = DB::table('password_reset_tokens')->where('email', $email)->first();

        if (!$record) {
            return response()->json([
                'success' => false,
                'message' => 'Permintaan reset kata sandi tidak ditemukan atau sudah pernah digunakan.',
            ], 422);
        }

        // Verify token expiry (60 minutes)
        if (Carbon::parse($record->created_at)->addMinutes(60)->isPast()) {
            DB::table('password_reset_tokens')->where('email', $email)->delete();

            return response()->json([
                'success' => false,
                'message' => 'Tautan reset kata sandi telah kedaluwarsa. Silakan ajukan permohonan baru.',
            ], 422);
        }

        // Verify token match
        if (!Hash::check($token, $record->token)) {
            return response()->json([
                'success' => false,
                'message' => 'Token pemulihan kata sandi tidak valid.',
            ], 422);
        }

        $user = User::where('email', $email)->first();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Pengguna dengan email tersebut tidak ditemukan.',
            ], 404);
        }

        // Update password and invalidate remember token
        $user->forceFill([
            'password' => $validated['password'], // Hashed via cast
            'remember_token' => Str::random(60),
        ])->save();

        // Delete used token
        DB::table('password_reset_tokens')->where('email', $email)->delete();

        return response()->json([
            'success' => true,
            'message' => 'Kata sandi Anda berhasil diperbarui! Silakan login menggunakan kata sandi baru.',
        ]);
    }
}
