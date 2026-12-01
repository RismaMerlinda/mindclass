<?php

namespace App\Http\Controllers;

use App\Models\GameTemplate;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class GameTemplateController extends Controller
{
    /**
     * Get list of all available adaptive game templates.
     */
    public function index(): JsonResponse
    {
        $templates = GameTemplate::all();

        return response()->json([
            'success' => true,
            'count' => $templates->count(),
            'data' => $templates,
        ]);
    }
}
