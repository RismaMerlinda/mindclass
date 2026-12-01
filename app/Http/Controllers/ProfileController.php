<?php

namespace App\Http\Controllers;

use App\Models\School;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class ProfileController extends Controller
{
    /**
     * Show the authenticated user's profile.
     */
    public function show(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();

        return response()->json([
            'success' => true,
            'data' => $user->load('school'),
        ]);
    }

    /**
     * Update authenticated user's profile information.
     */
    public function update(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();

        $validated = $request->validate([
            'name' => 'required|string|min:2|max:100',
            'phone_number' => 'nullable|string|max:25',
            'school_name' => 'nullable|string|min:2|max:150',
        ], [
            'name.required' => 'Nama lengkap wajib diisi.',
            'name.min' => 'Nama minimal terdiri dari 2 karakter.',
        ]);

        $user->name = strip_tags(trim($validated['name']));
        $user->phone_number = isset($validated['phone_number']) ? strip_tags(trim($validated['phone_number'])) : null;

        // If user is a teacher and provided school_name, update school relation
        if ($user->isTeacher() && !empty($validated['school_name'])) {
            $schoolName = strip_tags(trim($validated['school_name']));
            $school = School::firstOrCreate(['name' => $schoolName]);
            $user->school_id = $school->id;
        }

        // NOTE: Role is strictly NOT editable by user
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Informasi profil berhasil diperbarui.',
            'data' => $user->fresh()->load('school'),
        ]);
    }

    /**
     * Update authenticated user's password.
     */
    public function updatePassword(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();

        $validated = $request->validate([
            'current_password' => 'required|string',
            'password' => 'required|string|min:8|confirmed',
        ], [
            'current_password.required' => 'Kata sandi saat ini wajib diisi.',
            'password.required' => 'Kata sandi baru wajib diisi.',
            'password.min' => 'Kata sandi baru minimal 8 karakter.',
            'password.confirmed' => 'Konfirmasi kata sandi baru tidak cocok.',
        ]);

        if (!Hash::check($validated['current_password'], $user->password)) {
            throw ValidationException::withMessages([
                'current_password' => ['Kata sandi saat ini yang Anda masukkan salah.'],
            ]);
        }

        $user->password = $validated['password']; // automatically hashed by cast
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Kata sandi akun Anda telah berhasil diperbarui.',
        ]);
    }

    /**
     * Upload or update profile photo.
     */
    public function uploadPhoto(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();

        $request->validate([
            'photo' => 'required|image|mimes:jpeg,png,jpg,webp|max:2048',
        ], [
            'photo.required' => 'File foto profil wajib dipilih.',
            'photo.image' => 'File harus berupa format gambar valid.',
            'photo.mimes' => 'Format foto yang didukung: JPEG, PNG, JPG, atau WEBP.',
            'photo.max' => 'Ukuran foto maksimal 2 MB.',
        ]);

        if ($request->hasFile('photo')) {
            // Delete old photo if it exists on public disk
            if ($user->profile_photo && Storage::disk('public')->exists($user->profile_photo)) {
                Storage::disk('public')->delete($user->profile_photo);
            }

            $path = $request->file('photo')->store('profile_photos', 'public');
            $user->profile_photo = $path;
            $user->save();

            return response()->json([
                'success' => true,
                'message' => 'Foto profil berhasil diunggah.',
                'profile_photo_url' => $user->profile_photo_url,
                'data' => $user->fresh()->load('school'),
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Gagal mengunggah foto profil.',
        ], 400);
    }
}
