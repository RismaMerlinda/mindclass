<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ContactMessageController;
use App\Http\Controllers\DemoTrialController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TeacherStudentController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web API Endpoints (Session & Cookie-based Authentication)
|--------------------------------------------------------------------------
*/
Route::prefix('api')->group(function () {
    // Contact Messages (Feature 1 preserved)
    Route::post('/contact-messages', [ContactMessageController::class, 'store']);
    Route::post('/contact', [ContactMessageController::class, 'store']);
    Route::get('/contact-messages', [ContactMessageController::class, 'index']);

    // One-Time Free Demo Simulation Gate
    Route::prefix('demo')->group(function () {
        Route::post('/start', [DemoTrialController::class, 'start']);
        Route::post('/complete', [DemoTrialController::class, 'complete']);
        Route::get('/status', [DemoTrialController::class, 'status']);
    });

    // Authentication Routes
    Route::prefix('auth')->group(function () {
        Route::post('/register-teacher', [AuthController::class, 'registerTeacher']);
        Route::post('/login', [AuthController::class, 'login']);
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
        Route::post('/reset-password', [AuthController::class, 'resetPassword']);
    });

    // Profile Management (Authenticated Users)
    Route::prefix('user')->middleware('auth')->group(function () {
        Route::get('/profile', [ProfileController::class, 'show']);
        Route::put('/profile', [ProfileController::class, 'update']);
        Route::put('/profile/password', [ProfileController::class, 'updatePassword']);
        Route::post('/profile/photo', [ProfileController::class, 'uploadPhoto']);
    });

    // Teacher-Only Protected Endpoints
    Route::prefix('teacher')->middleware(['auth', 'role:teacher'])->group(function () {
        // Student Management (Feature 4)
        Route::get('/students', [TeacherStudentController::class, 'index']);
        Route::post('/students', [TeacherStudentController::class, 'store']);
        Route::get('/students/{id}', [TeacherStudentController::class, 'show']);
        Route::put('/students/{id}', [TeacherStudentController::class, 'update']);
        Route::delete('/students/{id}', [TeacherStudentController::class, 'destroy']);
        Route::get('/students/{id}/access-preferences', [TeacherStudentController::class, 'getAccessPreferences']);
        Route::put('/students/{id}/access-preferences', [TeacherStudentController::class, 'updateAccessPreferences']);
        Route::get('/students/{id}/learning-activities', [TeacherStudentController::class, 'getLearningActivities']);
        Route::get('/students/{id}/notes', [TeacherStudentController::class, 'getNotes']);
        Route::post('/students/{id}/notes', [TeacherStudentController::class, 'storeNote']);

        // Teacher Dashboard API Endpoints
        Route::get('/dashboard/overview', [\App\Http\Controllers\TeacherDashboardController::class, 'overview']);
        Route::get('/dashboard/activity', [\App\Http\Controllers\TeacherDashboardController::class, 'activity']);
        Route::get('/dashboard/recent-students', [\App\Http\Controllers\TeacherDashboardController::class, 'recentStudents']);
        Route::get('/dashboard/recent-materials', [\App\Http\Controllers\TeacherDashboardController::class, 'recentMaterials']);
        Route::get('/materials', [\App\Http\Controllers\TeacherDashboardController::class, 'materials']);
        Route::post('/materials', [\App\Http\Controllers\TeacherDashboardController::class, 'storeMaterial']);

        // Learning Materials & Questions (Feature 5)
        Route::get('/learning-materials', [\App\Http\Controllers\LearningMaterialController::class, 'index']);
        Route::post('/learning-materials', [\App\Http\Controllers\LearningMaterialController::class, 'store']);
        Route::get('/learning-materials/{id}', [\App\Http\Controllers\LearningMaterialController::class, 'show']);
        Route::put('/learning-materials/{id}', [\App\Http\Controllers\LearningMaterialController::class, 'update']);
        Route::delete('/learning-materials/{id}', [\App\Http\Controllers\LearningMaterialController::class, 'destroy']);
        Route::post('/learning-materials/{id}/questions', [\App\Http\Controllers\LearningMaterialController::class, 'storeQuestion']);
        Route::put('/questions/{id}', [\App\Http\Controllers\LearningMaterialController::class, 'updateQuestion']);
        Route::delete('/questions/{id}', [\App\Http\Controllers\LearningMaterialController::class, 'destroyQuestion']);

        // Game Templates
        Route::get('/game-templates', [\App\Http\Controllers\GameTemplateController::class, 'index']);

        // Adaptive Game Generator & Assignments (Feature 5)
        Route::get('/games', [\App\Http\Controllers\AdaptiveGameController::class, 'index']);
        Route::post('/games', [\App\Http\Controllers\AdaptiveGameController::class, 'store']);
        Route::get('/games/{id}', [\App\Http\Controllers\AdaptiveGameController::class, 'show']);
        Route::put('/games/{id}', [\App\Http\Controllers\AdaptiveGameController::class, 'update']);
        Route::delete('/games/{id}', [\App\Http\Controllers\AdaptiveGameController::class, 'destroy']);
        Route::post('/games/{id}/generate-variants', [\App\Http\Controllers\AdaptiveGameController::class, 'generateVariants']);
        Route::get('/games/{id}/variants', [\App\Http\Controllers\AdaptiveGameController::class, 'getVariants']);
        Route::post('/games/{id}/publish', [\App\Http\Controllers\AdaptiveGameController::class, 'publish']);
        Route::post('/games/{id}/assignments', [\App\Http\Controllers\AdaptiveGameController::class, 'assign']);
        Route::get('/games/{id}/assignments', [\App\Http\Controllers\AdaptiveGameController::class, 'getAssignments']);
    });

    // Student-Only Protected Endpoints (Feature 6: MINDCLASS Adventure World)
    Route::prefix('student')->middleware(['auth', 'role:student'])->group(function () {
        Route::get('/adventure/overview', [\App\Http\Controllers\StudentAdventureController::class, 'overview']);
        Route::put('/adventure/profile', [\App\Http\Controllers\StudentAdventureController::class, 'updateProfile']);
        Route::get('/adventure/game/{id}', [\App\Http\Controllers\StudentAdventureController::class, 'getMissionGame']);
        Route::post('/adventure/game/{id}/session', [\App\Http\Controllers\StudentAdventureController::class, 'saveSession']);

        Route::get('/learning-overview', [\App\Http\Controllers\StudentAdventureController::class, 'overview']);
    });
});

/*
|--------------------------------------------------------------------------
| SPA Catch-All Route (Renders React Application for all frontend URLs)
|--------------------------------------------------------------------------
*/
Route::get('/{any?}', function () {
    return view('welcome');
})->where('any', '^(?!api|storage).*$')->name('spa');
