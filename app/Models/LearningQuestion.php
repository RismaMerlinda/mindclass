<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class LearningQuestion extends Model
{
    use HasFactory;

    protected $fillable = [
        'learning_material_id',
        'question_text',
        'question_image',
        'audio_instruction',
        'question_order',
        'feedback_correct',
        'feedback_incorrect',
        'metadata',
    ];

    protected $casts = [
        'metadata' => 'array',
        'question_order' => 'integer',
    ];

    public function material(): BelongsTo
    {
        return $this->belongsTo(LearningMaterial::class, 'learning_material_id');
    }

    public function options(): HasMany
    {
        return $this->hasMany(QuestionOption::class, 'question_id')->orderBy('option_order');
    }
}
