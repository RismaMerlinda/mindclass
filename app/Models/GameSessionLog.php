<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GameSessionLog extends Model
{
    use HasFactory;

    protected $table = 'game_session_logs';

    protected $fillable = [
        'game_session_id',
        'student_id',
        'learning_question_id',
        'mission_type',
        'question_prompt',
        'student_answer',
        'correct_answer',
        'is_correct',
        'response_time_ms',
        'interaction_errors_count',
        'assistance_needed',
        'access_method_used',
    ];

    protected $casts = [
        'is_correct' => 'boolean',
        'assistance_needed' => 'boolean',
        'response_time_ms' => 'integer',
        'interaction_errors_count' => 'integer',
    ];

    public function session(): BelongsTo
    {
        return $this->belongsTo(GameSession::class, 'game_session_id');
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function question(): BelongsTo
    {
        return $this->belongsTo(LearningQuestion::class, 'learning_question_id');
    }
}
