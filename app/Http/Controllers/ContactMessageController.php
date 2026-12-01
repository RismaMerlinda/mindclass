<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class ContactMessageController extends Controller
{
    /**
     * Display a listing of contact messages (for testing/admin monitoring).
     */
    public function index(): JsonResponse
    {
        $messages = ContactMessage::latest()->take(20)->get();

        return response()->json([
            'success' => true,
            'count' => $messages->count(),
            'data' => $messages,
        ]);
    }

    /**
     * Store a newly created contact message in storage.
     */
    public function store(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'name' => 'required|string|min:2|max:100',
                'email' => 'required|email|max:150',
                'subject' => 'required|string|min:3|max:200',
                'message' => 'required|string|min:10|max:5000',
            ], [
                'name.required' => 'Nama lengkap wajib diisi.',
                'name.min' => 'Nama minimal terdiri dari 2 karakter.',
                'email.required' => 'Alamat email wajib diisi.',
                'email.email' => 'Format email tidak valid.',
                'subject.required' => 'Subjek pesan wajib diisi.',
                'subject.min' => 'Subjek minimal terdiri dari 3 karakter.',
                'message.required' => 'Isi pesan wajib diisi.',
                'message.min' => 'Pesan minimal terdiri dari 10 karakter.',
            ]);

            // Sanitize inputs to prevent XSS while keeping text safe
            $sanitized = [
                'name' => strip_tags(trim($validated['name'])),
                'email' => filter_var(trim($validated['email']), FILTER_SANITIZE_EMAIL),
                'subject' => strip_tags(trim($validated['subject'])),
                'message' => strip_tags(trim($validated['message'])),
            ];

            // Store message into MySQL database
            $contactMessage = ContactMessage::create($sanitized);

            return response()->json([
                'success' => true,
                'message' => 'Terima kasih! Pesan Anda telah berhasil terkirim dan tersimpan. Tim MINDCLASS akan segera menghubungi Anda.',
                'data' => [
                    'id' => $contactMessage->id,
                    'name' => $contactMessage->name,
                    'email' => $contactMessage->email,
                    'subject' => $contactMessage->subject,
                    'created_at' => $contactMessage->created_at->toIso8601String(),
                ],
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal. Silakan periksa kembali formulir Anda.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Throwable $e) {
            Log::error('Failed to save contact message: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan pada server saat menyimpan pesan. Silakan coba lagi nanti.',
                'error' => config('app.debug') ? $e->getMessage() : null,
            ], 500);
        }
    }
}
