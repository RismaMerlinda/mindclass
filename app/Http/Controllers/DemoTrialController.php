<?php

namespace App\Http\Controllers;

use App\Models\DemoTrial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class DemoTrialController extends Controller
{
    /**
     * Start or resume a one-time free demo session for a given email.
     * Once completed, the same email cannot start another free demo.
     */
    public function start(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'email' => 'required|email|max:150',
                'name' => 'nullable|string|min:2|max:100',
            ], [
                'email.required' => 'Alamat email wajib diisi untuk membuka simulasi gratis.',
                'email.email' => 'Format alamat email tidak valid.',
                'name.min' => 'Nama minimal terdiri dari 2 karakter.',
            ]);

            $email = strtolower(trim(filter_var($validated['email'], FILTER_SANITIZE_EMAIL)));
            $name = isset($validated['name']) ? strip_tags(trim($validated['name'])) : null;

            $existing = DemoTrial::where('email', $email)->first();

            if ($existing) {
                if ($existing->completed_at !== null) {
                    return response()->json([
                        'success' => false,
                        'already_used' => true,
                        'message' => 'Email ini sudah pernah menggunakan kesempatan Demo Simulasi Gratis (maksimal 1 kali pemakaian). Silakan daftar akun Guru atau hubungi tim MINDCLASS untuk akses penuh.',
                    ], 403);
                }

                // Resume unfinished single session
                return response()->json([
                    'success' => true,
                    'resumed' => true,
                    'message' => 'Melanjutkan sesi demo simulasi gratis Anda.',
                    'data' => [
                        'email' => $existing->email,
                        'name' => $existing->name,
                        'session_token' => $existing->session_token,
                    ],
                ], 200);
            }

            $trial = DemoTrial::create([
                'email' => $email,
                'name' => $name ?: null,
                'session_token' => Str::random(48),
                'started_at' => now(),
            ]);

            return response()->json([
                'success' => true,
                'resumed' => false,
                'message' => 'Selamat datang! Simulasi Demo Gratis MINDCLASS berhasil dibuka.',
                'data' => [
                    'email' => $trial->email,
                    'name' => $trial->name,
                    'session_token' => $trial->session_token,
                ],
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Periksa kembali email yang Anda masukkan.',
                'errors' => $e->errors(),
            ], 422);
        }
    }

    /**
     * Mark the one-time demo session as completed so the email cannot reuse it.
     */
    public function complete(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'session_token' => 'required|string|max:64',
            'questions_answered' => 'required|integer|min:0|max:50',
            'correct_answers' => 'required|integer|min:0|max:50',
            'preferred_mode' => 'nullable|string|max:50',
        ]);

        $trial = DemoTrial::where('session_token', $validated['session_token'])->first();

        if (!$trial) {
            return response()->json([
                'success' => false,
                'message' => 'Sesi demo tidak ditemukan.',
            ], 404);
        }

        if ($trial->completed_at === null) {
            $trial->update([
                'completed_at' => now(),
                'questions_answered' => $validated['questions_answered'],
                'correct_answers' => $validated['correct_answers'],
                'preferred_mode' => $validated['preferred_mode'] ?? null,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Demo simulasi gratis telah selesai dan tercatat.',
            'data' => [
                'email' => $trial->email,
                'completed_at' => $trial->completed_at->toIso8601String(),
                'questions_answered' => $trial->questions_answered,
                'correct_answers' => $trial->correct_answers,
            ],
        ]);
    }

    /**
     * Check active demo session token status.
     */
    public function status(Request $request): JsonResponse
    {
        $token = (string) $request->query('token', '');
        if ($token === '') {
            return response()->json(['success' => true, 'active' => false]);
        }

        $trial = DemoTrial::where('session_token', $token)->first();
        if (!$trial || $trial->completed_at !== null) {
            return response()->json([
                'success' => true,
                'active' => false,
                'already_used' => $trial !== null && $trial->completed_at !== null,
            ]);
        }

        return response()->json([
            'success' => true,
            'active' => true,
            'data' => [
                'email' => $trial->email,
                'name' => $trial->name,
                'session_token' => $trial->session_token,
            ],
        ]);
    }
}
