<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DemoTrial extends Model
{
    use HasFactory;

    protected $fillable = [
        'email',
        'name',
        'session_token',
        'started_at',
        'completed_at',
        'questions_answered',
        'correct_answers',
        'preferred_mode',
    ];

    protected $casts = [
        'started_at' => 'datetime',
        'completed_at' => 'datetime',
    ];
}
