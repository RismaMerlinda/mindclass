import React from 'react';

/**
 * Rounded pastel 3D-styled animal illustrations for the Hero Live Demo.
 * Reacts smoothly when hovered, active, or answered.
 */
export default function AnimalIllustration({ animal, state = 'idle', className = 'w-14 h-14' }) {
    const animClass =
        state === 'correct'
            ? 'mc-celebrate'
            : state === 'wrong'
            ? 'mc-encourage-tilt'
            : 'mc-float-slow';

    if (animal === 'elephant') {
        return (
            <svg viewBox="0 0 80 80" className={`${className} ${animClass}`} aria-hidden="true">
                <defs>
                    <radialGradient id="elBody" cx="38%" cy="32%" r="68%">
                        <stop offset="0%" stopColor="#BFDBFE" />
                        <stop offset="65%" stopColor="#93C5FD" />
                        <stop offset="100%" stopColor="#60A5FA" />
                    </radialGradient>
                </defs>
                {/* Big floppy ears */}
                <ellipse cx="18" cy="40" rx="14" ry="18" fill="#60A5FA" />
                <ellipse cx="18" cy="40" rx="9" ry="12" fill="#FBCFE8" opacity="0.85" />
                <ellipse cx="62" cy="40" rx="14" ry="18" fill="#60A5FA" />
                <ellipse cx="62" cy="40" rx="9" ry="12" fill="#FBCFE8" opacity="0.85" />
                {/* Head */}
                <circle cx="40" cy="39" r="21" fill="url(#elBody)" />
                {/* Eyes */}
                <g className="mc-eye-blink">
                    <circle cx="32" cy="34" r="3" fill="#0F172A" />
                    <circle cx="31" cy="33" r="1" fill="#FFFFFF" />
                    <circle cx="48" cy="34" r="3" fill="#0F172A" />
                    <circle cx="47" cy="33" r="1" fill="#FFFFFF" />
                </g>
                {/* Rosy cheeks */}
                <ellipse cx="26" cy="41" rx="3.5" ry="2.2" fill="#FDA4AF" opacity="0.7" />
                <ellipse cx="54" cy="41" rx="3.5" ry="2.2" fill="#FDA4AF" opacity="0.7" />
                {/* Long trunk */}
                <path
                    d="M36 42 C36 55, 45 64, 52 58 C54 56, 51 52, 48 54 C45 56, 43 50, 44 42 Z"
                    fill="#93C5FD"
                    stroke="#3B82F6"
                    strokeWidth="1.5"
                />
            </svg>
        );
    }

    if (animal === 'giraffe') {
        return (
            <svg viewBox="0 0 80 80" className={`${className} ${animClass}`} aria-hidden="true">
                {/* Neck */}
                <rect x="33" y="45" width="14" height="26" rx="6" fill="#FDE68A" />
                <circle cx="38" cy="54" r="2.5" fill="#F59E0B" opacity="0.7" />
                <circle cx="43" cy="62" r="2.5" fill="#F59E0B" opacity="0.7" />
                {/* Ossicones (horns) */}
                <line x1="33" y1="22" x2="31" y2="13" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
                <circle cx="31" cy="12" r="3.5" fill="#F59E0B" />
                <line x1="47" y1="22" x2="49" y2="13" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
                <circle cx="49" cy="12" r="3.5" fill="#F59E0B" />
                {/* Ears */}
                <ellipse cx="23" cy="28" rx="7" ry="4" transform="rotate(-20 23 28)" fill="#FCD34D" />
                <ellipse cx="57" cy="28" rx="7" ry="4" transform="rotate(20 57 28)" fill="#FCD34D" />
                {/* Head */}
                <ellipse cx="40" cy="34" rx="15" ry="14" fill="#FDE68A" />
                <ellipse cx="40" cy="41" rx="10" ry="7" fill="#FEF3C7" />
                {/* Eyes */}
                <g className="mc-eye-blink">
                    <circle cx="34" cy="31" r="2.8" fill="#0F172A" />
                    <circle cx="33" cy="30" r="1" fill="#FFFFFF" />
                    <circle cx="46" cy="31" r="2.8" fill="#0F172A" />
                    <circle cx="45" cy="30" r="1" fill="#FFFFFF" />
                </g>
                {/* Smile */}
                <path d="M36 42 Q40 45 44 42" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            </svg>
        );
    }

    if (animal === 'dolphin') {
        return (
            <svg viewBox="0 0 80 80" className={`${className} ${animClass}`} aria-hidden="true">
                {/* Water splash */}
                <path d="M16 62 Q28 57 40 62 T64 62" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" fill="none" />
                {/* Dorsal fin */}
                <path d="M38 22 C44 12, 50 18, 46 27 Z" fill="#0284C7" />
                {/* Body */}
                <path
                    d="M16 48 C18 28, 44 20, 62 34 C68 38, 69 44, 62 46 C54 48, 46 53, 36 55 C28 57, 22 61, 16 64 C19 57, 15 53, 16 48 Z"
                    fill="#38BDF8"
                />
                {/* Belly */}
                <path d="M24 50 C34 45, 48 45, 58 44 C50 50, 38 53, 24 50 Z" fill="#E0F2FE" />
                {/* Eye */}
                <circle cx="53" cy="36" r="2.8" fill="#0F172A" />
                <circle cx="52" cy="35" r="1" fill="#FFFFFF" />
                <path d="M56 41 Q60 43 63 40" stroke="#0369A1" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            </svg>
        );
    }

    // Cat fallback
    return (
        <svg viewBox="0 0 80 80" className={`${className} ${animClass}`} aria-hidden="true">
            {/* Ears */}
            <path d="M21 36 L23 16 L38 27 Z" fill="#FDBA74" />
            <path d="M24 32 L25 20 L34 27 Z" fill="#FBCFE8" />
            <path d="M59 36 L57 16 L42 27 Z" fill="#FDBA74" />
            <path d="M56 32 L55 20 L46 27 Z" fill="#FBCFE8" />
            {/* Head */}
            <ellipse cx="40" cy="44" rx="22" ry="19" fill="#FED7AA" />
            {/* Eyes */}
            <g className="mc-eye-blink">
                <circle cx="32" cy="41" r="3" fill="#0F172A" />
                <circle cx="31" cy="40" r="1" fill="#FFFFFF" />
                <circle cx="48" cy="41" r="3" fill="#0F172A" />
                <circle cx="47" cy="40" r="1" fill="#FFFFFF" />
            </g>
            {/* Nose & whiskers */}
            <polygon points="40,46 37,49 43,49" fill="#FB7185" />
            <path d="M35 51 Q40 54 45 51" stroke="#7C2D12" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <line x1="16" y1="45" x2="25" y2="46" stroke="#9A3412" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="16" y1="50" x2="25" y2="49" stroke="#9A3412" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="64" y1="45" x2="55" y2="46" stroke="#9A3412" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="64" y1="50" x2="55" y2="49" stroke="#9A3412" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
    );
}
