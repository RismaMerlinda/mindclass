<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Student extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'user_id',
        'teacher_id',
        'school_id',
        'student_code',
        'date_of_birth',
        'gender',
        'class_grade',
        'profile_photo',
        'learning_notes',
        'status',
    ];

    protected $casts = [
        'date_of_birth' => 'date',
    ];

    /**
     * User account associated with this student profile.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * Teacher who manages this student.
     */
    public function teacher(): BelongsTo
    {
        return $this->belongsTo(User::class, 'teacher_id');
    }

    /**
     * School where this student is enrolled.
     */
    public function school(): BelongsTo
    {
        return $this->belongsTo(School::class, 'school_id');
    }

    /**
     * Access preferences (the 5 access methods).
     */
    public function accessPreferences(): HasOne
    {
        return $this->hasOne(StudentAccessPreference::class, 'student_id');
    }

    /**
     * Teacher notes for this student.
     */
    public function notes(): HasMany
    {
        return $this->hasMany(TeacherNote::class, 'student_id')->latest();
    }

    /**
     * Learning activity sessions.
     */
    public function gameSessions(): HasMany
    {
        return $this->hasMany(GameSession::class, 'student_id', 'user_id');
    }

    /**
     * Assigned games.
     */
    public function assignments(): HasMany
    {
        return $this->hasMany(GameAssignment::class, 'student_id');
    }

    /**
     * Adventure World profile for this student.
     */
    public function adventureProfile(): HasOne
    {
        return $this->hasOne(StudentAdventureProfile::class, 'student_id');
    }
}
