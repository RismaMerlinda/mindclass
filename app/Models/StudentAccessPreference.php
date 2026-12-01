<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StudentAccessPreference extends Model
{
    use HasFactory;

    protected $fillable = [
        'student_id',
        'standard_touch',
        'large_button_touch',
        'one_hand_interaction',
        'hand_gesture_recognition',
        'audio_instruction',
        'primary_access_method',
    ];

    protected $casts = [
        'standard_touch' => 'boolean',
        'large_button_touch' => 'boolean',
        'one_hand_interaction' => 'boolean',
        'hand_gesture_recognition' => 'boolean',
        'audio_instruction' => 'boolean',
    ];

    /**
     * Student associated with these access preferences.
     */
    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class, 'student_id');
    }
}
