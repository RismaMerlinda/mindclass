<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class LearningMaterial extends Model
{
    use HasFactory;

    protected $fillable = [
        'teacher_id',
        'title',
        'subject',
        'topic',
        'learning_objective',
        'grade_level',
        'estimated_duration',
        'description',
        'content',
        'status',
    ];

    public function teacher(): BelongsTo
    {
        return $this->belongsTo(User::class, 'teacher_id');
    }

    public function questions(): HasMany
    {
        return $this->hasMany(LearningQuestion::class, 'learning_material_id')->orderBy('question_order');
    }

    public function games(): HasMany
    {
        return $this->hasMany(GeneratedGame::class, 'learning_material_id');
    }
}
