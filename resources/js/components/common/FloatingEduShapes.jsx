import React from 'react';

function PlusCluster({ className = '' }) {
    return (
        <svg viewBox="0 0 70 70" className={`w-14 h-14 ${className}`} aria-hidden="true">
            <g strokeLinecap="round" strokeWidth="6">
                <line x1="16" y1="22" x2="16" y2="38" stroke="#60A5FA" />
                <line x1="8" y1="30" x2="24" y2="30" stroke="#60A5FA" />

                <line x1="46" y1="8" x2="46" y2="22" stroke="#A78BFA" />
                <line x1="39" y1="15" x2="53" y2="15" stroke="#A78BFA" />

                <line x1="38" y1="46" x2="38" y2="60" stroke="#34D399" />
                <line x1="31" y1="53" x2="45" y2="53" stroke="#34D399" />
            </g>
        </svg>
    );
}

function MiniTabletProp({ className = '' }) {
    return (
        <svg viewBox="0 0 64 52" className={`w-14 h-12 ${className}`} aria-hidden="true">
            <rect x="4" y="6" width="56" height="40" rx="9" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2.5" />
            <rect x="10" y="12" width="44" height="28" rx="5" fill="#EFF6FF" />
            <rect x="14" y="16" width="16" height="10" rx="3" fill="#60A5FA" />
            <rect x="34" y="16" width="16" height="10" rx="3" fill="#34D399" />
            <rect x="14" y="29" width="36" height="7" rx="3" fill="#FDE68A" />
        </svg>
    );
}

function MathCalcProp({ className = '' }) {
    return (
        <svg viewBox="0 0 72 48" className={`w-16 h-11 ${className}`} aria-hidden="true">
            <rect x="3" y="4" width="66" height="40" rx="12" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2" />
            <rect x="10" y="12" width="16" height="24" rx="5" fill="#DBEAFE" />
            <text x="18" y="29" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1D4ED8">
                1
            </text>
            <text x="33" y="29" textAnchor="middle" fontSize="14" fontWeight="800" fill="#3B82F6">
                +
            </text>
            <rect x="40" y="12" width="16" height="24" rx="5" fill="#D1FAE5" />
            <text x="48" y="29" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">
                2
            </text>
        </svg>
    );
}

function GeometricBlocksProp({ className = '' }) {
    return (
        <svg viewBox="0 0 70 64" className={`w-14 h-13 ${className}`} aria-hidden="true">
            {/* Soft rounded cube */}
            <rect x="8" y="28" width="24" height="24" rx="6" fill="#C4B5FD" stroke="#8B5CF6" strokeWidth="2" />
            {/* Triangle block */}
            <polygon points="48,10 64,38 32,38" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round" />
            {/* Circle block */}
            <circle cx="48" cy="48" r="10" fill="#93C5FD" stroke="#3B82F6" strokeWidth="2" />
        </svg>
    );
}

/**
 * Playful floating educational props (colorful plus clusters, mini tablets,
 * calculation tiles, and geometric blocks) tailored for MINDCLASS sections.
 */
export default function FloatingEduShapes({ variant = 'about' }) {
    if (variant === 'hero') {
        return (
            <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <PlusCluster className="absolute top-24 left-6 opacity-80 mc-float-slow" />
                <MiniTabletProp className="absolute top-20 right-[42%] opacity-85 mc-float-reverse drop-shadow-xs" />
                <MathCalcProp className="hidden xl:block absolute bottom-28 left-8 opacity-90 mc-float drop-shadow-xs" />
                <GeometricBlocksProp className="hidden xl:block absolute top-28 right-8 opacity-85 mc-float-slow drop-shadow-xs" />
            </div>
        );
    }

    if (variant === 'about') {
        return (
            <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <PlusCluster className="absolute top-10 left-8 opacity-75 mc-float-slow" />
                <MathCalcProp className="absolute top-14 right-10 opacity-85 mc-float-reverse drop-shadow-xs" />
                <GeometricBlocksProp className="absolute bottom-10 right-12 opacity-80 mc-float" />
            </div>
        );
    }

    if (variant === 'features') {
        return (
            <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <MiniTabletProp className="absolute top-12 left-10 opacity-85 mc-float-slow drop-shadow-xs" />
                <PlusCluster className="absolute top-14 right-10 opacity-75 mc-float-reverse" />
                <GeometricBlocksProp className="absolute bottom-12 left-12 opacity-80 mc-float" />
            </div>
        );
    }

    if (variant === 'howItWorks') {
        return (
            <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <PlusCluster className="absolute top-10 right-10 opacity-75 mc-float-slow" />
                <MathCalcProp className="absolute bottom-10 left-10 opacity-80 mc-float-reverse drop-shadow-xs" />
            </div>
        );
    }

    if (variant === 'accessibility') {
        return (
            <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <GeometricBlocksProp className="absolute top-12 left-10 opacity-80 mc-float-slow" />
                <MiniTabletProp className="absolute bottom-14 right-10 opacity-85 mc-float-reverse drop-shadow-xs" />
            </div>
        );
    }

    if (variant === 'pricing') {
        return (
            <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <PlusCluster className="absolute top-12 left-12 opacity-75 mc-float-slow" />
                <MathCalcProp className="absolute top-14 right-12 opacity-80 mc-float-reverse drop-shadow-xs" />
            </div>
        );
    }

    // contact
    return (
        <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <MiniTabletProp className="absolute top-12 left-10 opacity-80 mc-float-slow drop-shadow-xs" />
            <PlusCluster className="absolute top-14 right-10 opacity-75 mc-float-reverse" />
        </div>
    );
}
