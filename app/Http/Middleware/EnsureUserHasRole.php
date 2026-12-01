<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserHasRole
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @param  string  ...$roles
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        if (!Auth::check()) {
            if ($request->expectsJson() || $request->is('api/*')) {
                return response()->json([
                    'success' => false,
                    'message' => 'Sesi Anda telah berakhir atau belum terautentikasi. Silakan login kembali.',
                ], 401);
            }

            return redirect()->route('login');
        }

        $user = Auth::user();

        // Check if user has any of the allowed roles
        if (!empty($roles) && !in_array($user->role, $roles, true)) {
            if ($request->expectsJson() || $request->is('api/*')) {
                return response()->json([
                    'success' => false,
                    'message' => 'Akses ditolak. Peran pengguna (' . $user->role . ') tidak memiliki izin untuk mengakses sumber daya ini.',
                    'current_role' => $user->role,
                    'allowed_roles' => $roles,
                ], 403);
            }

            // Redirect user to their own role-based home if accessing unauthorized page
            if ($user->role === 'teacher') {
                return redirect('/teacher/dashboard');
            } elseif ($user->role === 'student') {
                return redirect('/student/learning');
            }

            abort(403, 'Akses tidak diizinkan untuk peran Anda.');
        }

        return $next($request);
    }
}
