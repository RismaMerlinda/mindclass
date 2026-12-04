import React, { useState, useId } from 'react';

const SIZE_MAP = {
    xs: 'w-14 h-14',
    sm: 'w-20 h-20',
    md: 'w-28 h-28',
    lg: 'w-36 h-36 sm:w-40 sm:h-40',
    xl: 'w-44 h-44 sm:w-48 sm:h-48',
};

/**
 * Mindi — MINDCLASS Friendly Edutech & Gaming Robot Mascot
 * Rounded 3D-styled pastel-blue & white tech robot with LED visor expressions,
 * natural eye blinking, gentle floating motion, and waving arm interaction.
 */
export default function Mascot({
    mood = 'happy',
    size = 'md',
    interactive = true,
    speechBubble = null,
    className = '',
    onInteract = null,
    label = 'Mindi, robot pintar pendamping belajar MINDCLASS',
}) {
    const uid = useId().replace(/:/g, '');
    const [hoveredWave, setHoveredWave] = useState(false);

    const activeMood = hoveredWave ? 'waving' : mood;
    const isWaving = activeMood === 'waving' || activeMood === 'welcoming';
    const isCelebrating = activeMood === 'celebrating';
    const isEncouraging = activeMood === 'encouraging';
    const isThinking = activeMood === 'thinking';
    const isStudying = activeMood === 'studying';

    const handleClick = () => {
        if (!interactive) return;
        setHoveredWave(true);
        if (onInteract) onInteract();
        setTimeout(() => setHoveredWave(false), 1800);
    };

    const motionWrapperClass = isCelebrating
        ? 'mc-celebrate'
        : isEncouraging
        ? 'mc-encourage-tilt'
        : 'mc-float';

    return (
        <div
            className={`relative inline-flex flex-col items-center select-none ${className}`}
            onMouseEnter={interactive ? () => setHoveredWave(true) : undefined}
            onMouseLeave={interactive ? () => setHoveredWave(false) : undefined}
        >
            {/* Optional Speech Bubble */}
            {speechBubble && (
                <div
                    key={speechBubble}
                    className="mb-2 max-w-[230px] px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-xs border border-blue-200/90 shadow-md text-xs font-bold text-slate-700 text-center leading-snug mc-pop-in relative z-20"
                    role="status"
                    aria-live="polite"
                >
                    <span>{speechBubble}</span>
                    <span
                        className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-blue-200/90 rotate-45"
                        aria-hidden="true"
                    />
                </div>
            )}

            {/* Mascot Container */}
            <button
                type="button"
                onClick={handleClick}
                disabled={!interactive}
                aria-label={label}
                className={`relative ${SIZE_MAP[size] || SIZE_MAP.md} ${
                    interactive ? 'cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 rounded-full' : 'cursor-default'
                } transition-transform duration-200 ${interactive ? 'hover:scale-105 active:scale-95' : ''}`}
            >
                {/* Soft pastel aura behind robot */}
                <span
                    className={`absolute inset-2 rounded-full blur-xl opacity-75 pointer-events-none transition-colors duration-300 ${
                        isCelebrating
                            ? 'bg-emerald-200'
                            : isEncouraging
                            ? 'bg-amber-200'
                            : 'bg-sky-200'
                    }`}
                    aria-hidden="true"
                />

                {/* Celebration sparkles */}
                {isCelebrating && (
                    <svg
                        viewBox="0 0 120 120"
                        className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none mc-twinkle"
                        aria-hidden="true"
                    >
                        <path d="M18 24 L21 17 L24 24 L31 27 L24 30 L21 37 L18 30 L11 27 Z" fill="#FBBF24" />
                        <path d="M98 18 L100 13 L102 18 L107 20 L102 22 L100 27 L98 22 L93 20 Z" fill="#34D399" />
                        <circle cx="106" cy="54" r="3.5" fill="#60A5FA" />
                        <circle cx="14" cy="60" r="3" fill="#A78BFA" />
                    </svg>
                )}

                <svg
                    viewBox="0 0 160 165"
                    className={`w-full h-full drop-shadow-md ${motionWrapperClass}`}
                    role="img"
                    aria-hidden="true"
                >
                    <defs>
                        {/* Glossy White-Sky Robot Shell */}
                        <radialGradient id={`shell-${uid}`} cx="36%" cy="28%" r="72%">
                            <stop offset="0%" stopColor="#FFFFFF" />
                            <stop offset="58%" stopColor="#EFF6FF" />
                            <stop offset="100%" stopColor="#BFDBFE" />
                        </radialGradient>
                        {/* Pastel Royal-Sky Accent */}
                        <radialGradient id={`blue-${uid}`} cx="38%" cy="30%" r="70%">
                            <stop offset="0%" stopColor="#93C5FD" />
                            <stop offset="55%" stopColor="#3B82F6" />
                            <stop offset="100%" stopColor="#1D4ED8" />
                        </radialGradient>
                        {/* Dark Glossy LED Visor */}
                        <linearGradient id={`visor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#1E293B" />
                            <stop offset="100%" stopColor="#0F172A" />
                        </linearGradient>
                        {/* Soft Shadow */}
                        <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.18" />
                            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
                        </radialGradient>
                    </defs>

                    {/* Ground shadow */}
                    <ellipse cx="80" cy="154" rx="40" ry="7" fill={`url(#shadow-${uid})`} />

                    {/* Top Cute Glowing Antenna */}
                    <line x1="80" y1="27" x2="80" y2="14" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="80" cy="12" r="6" fill={isCelebrating ? '#34D399' : '#60A5FA'} />
                    <circle cx="78" cy="10" r="2" fill="#FFFFFF" opacity="0.85" />

                    {/* Rounded Robot Torso */}
                    <rect x="47" y="96" width="66" height="44" rx="22" fill={`url(#shell-${uid})`} stroke="#93C5FD" strokeWidth="2" />
                    {/* Chest Tech Panel */}
                    <rect x="59" y="106" width="42" height="24" rx="10" fill="#DBEAFE" />
                    {/* Glowing Game/Heart Core Emblem */}
                    <circle cx="80" cy="118" r="8" fill={isCelebrating ? '#10B981' : isEncouraging ? '#F59E0B' : '#2563EB'} />
                    <path
                        d="M77 118 H83 M80 115 V121"
                        stroke="#FFFFFF"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    />

                    {/* Cute Rounded Robot Feet / Hover Boots */}
                    <rect x="53" y="136" width="20" height="12" rx="6" fill={`url(#blue-${uid})`} />
                    <rect x="87" y="136" width="20" height="12" rx="6" fill={`url(#blue-${uid})`} />

                    {/* Left Arm */}
                    <g className={isWaving ? 'mc-wave-arm' : ''}>
                        {isWaving || isCelebrating ? (
                            <path
                                d="M47 107 C33 99, 25 82, 33 74 C39 69, 47 80, 50 96 Z"
                                fill={`url(#blue-${uid})`}
                            />
                        ) : (
                            <rect x="33" y="102" width="14" height="26" rx="7" transform="rotate(14 40 115)" fill={`url(#blue-${uid})`} />
                        )}
                    </g>

                    {/* Right Arm */}
                    <g>
                        {isCelebrating ? (
                            <path
                                d="M113 107 C127 99, 135 82, 127 74 C121 69, 113 80, 110 96 Z"
                                fill={`url(#blue-${uid})`}
                            />
                        ) : isThinking ? (
                            <path
                                d="M112 110 C123 102, 122 88, 108 88 C100 88, 99 99, 106 108 Z"
                                fill={`url(#blue-${uid})`}
                            />
                        ) : (
                            <rect x="113" y="102" width="14" height="26" rx="7" transform="rotate(-14 120 115)" fill={`url(#blue-${uid})`} />
                        )}
                    </g>

                    {/* Side Audio-Pod Ears */}
                    <rect x="27" y="51" width="12" height="26" rx="6" fill={`url(#blue-${uid})`} />
                    <rect x="121" y="51" width="12" height="26" rx="6" fill={`url(#blue-${uid})`} />

                    {/* Main Rounded 3D Robot Head */}
                    <rect x="35" y="27" width="90" height="68" rx="30" fill={`url(#shell-${uid})`} stroke="#93C5FD" strokeWidth="2.2" />
                    {/* Top glossy specular reflection */}
                    <ellipse cx="66" cy="36" rx="18" ry="5" fill="#FFFFFF" opacity="0.85" />

                    {/* Dark Glossy LED Face Visor */}
                    <rect x="44" y="39" width="72" height="46" rx="20" fill={`url(#visor-${uid})`} />
                    {/* Visor subtle top glass highlight */}
                    <path d="M54 44 H106" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.18" />

                    {/* LED Rosy Pastel Cheeks */}
                    <ellipse cx="55" cy="70" rx="5" ry="3" fill="#FDA4AF" opacity="0.7" />
                    <ellipse cx="105" cy="70" rx="5" ry="3" fill="#FDA4AF" opacity="0.7" />

                    {/* Glowing LED Eyes */}
                    {isCelebrating ? (
                        <g stroke="#34D399" strokeWidth="4" strokeLinecap="round" fill="none">
                            <path d="M56 61 Q62 52 68 61" />
                            <path d="M92 61 Q98 52 104 61" />
                        </g>
                    ) : (
                        <g className="mc-eye-blink">
                            <ellipse cx="62" cy="59" rx="6.5" ry="7.5" fill="#38BDF8" />
                            <circle cx="60" cy="56" r="2.3" fill="#FFFFFF" />
                            <ellipse cx="98" cy="59" rx="6.5" ry="7.5" fill="#38BDF8" />
                            <circle cx="96" cy="56" r="2.3" fill="#FFFFFF" />
                        </g>
                    )}

                    {/* LED Friendly Mouth */}
                    {isCelebrating ? (
                        <path d="M71 71 Q80 80 89 71" stroke="#34D399" strokeWidth="3.2" strokeLinecap="round" fill="none" />
                    ) : isEncouraging ? (
                        <path d="M73 73 Q80 76 87 73" stroke="#FBBF24" strokeWidth="2.8" strokeLinecap="round" fill="none" />
                    ) : isThinking ? (
                        <circle cx="80" cy="73" r="3" fill="#38BDF8" />
                    ) : (
                        <path d="M72 72 Q80 78 88 72" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" fill="none" />
                    )}

                    {/* Studying prop: Cute Mini Tablet */}
                    {isStudying && (
                        <g transform="translate(56, 114)">
                            <rect x="0" y="0" width="48" height="24" rx="5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
                            <rect x="5" y="4" width="38" height="16" rx="2.5" fill="#DBEAFE" />
                            <circle cx="15" cy="12" r="3.5" fill="#3B82F6" />
                            <circle cx="26" cy="12" r="3.5" fill="#10B981" />
                            <circle cx="37" cy="12" r="3.5" fill="#F59E0B" />
                        </g>
                    )}

                    {/* Welcoming prop: Cute Pastel Envelope */}
                    {activeMood === 'welcoming' && (
                        <g transform="translate(96, 108) rotate(-10)">
                            <rect x="0" y="0" width="32" height="22" rx="4" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="2" />
                            <path d="M2 2 L16 13 L30 2" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinejoin="round" />
                            <circle cx="27" cy="3" r="4" fill="#34D399" />
                        </g>
                    )}
                </svg>
            </button>
        </div>
    );
}
