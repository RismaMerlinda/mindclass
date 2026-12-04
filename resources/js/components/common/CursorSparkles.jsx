import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../utils/motion';

const BLUE_PALETTE = ['#2563EB', '#3B82F6', '#60A5FA', '#38BDF8', '#93C5FD'];

/**
 * Lightweight, accessible blue star/sparkle cursor trail.
 * Disabled automatically when prefers-reduced-motion is enabled or on touch pointers.
 */
export default function CursorSparkles() {
    const reducedMotion = useReducedMotion();
    const [sparkles, setSparkles] = useState([]);
    const lastSpawnRef = useRef(0);
    const idCounterRef = useRef(0);

    useEffect(() => {
        if (reducedMotion || typeof window === 'undefined') {
            setSparkles([]);
            return;
        }

        const handlePointerMove = (e) => {
            if (e.pointerType === 'touch') return;

            const now = performance.now();
            if (now - lastSpawnRef.current < 48) return;
            lastSpawnRef.current = now;

            const id = ++idCounterRef.current;
            const size = 10 + (id % 4) * 3; // 10px - 19px
            const color = BLUE_PALETTE[id % BLUE_PALETTE.length];
            const offsetX = ((id % 5) - 2) * 4;
            const offsetY = (((id + 2) % 5) - 2) * 4;

            setSparkles((prev) => [
                ...prev.slice(-13),
                {
                    id,
                    x: e.clientX + offsetX,
                    y: e.clientY + offsetY,
                    size,
                    color,
                    isDot: id % 4 === 0,
                },
            ]);

            setTimeout(() => {
                setSparkles((prev) => prev.filter((item) => item.id !== id));
            }, 680);
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        return () => window.removeEventListener('pointermove', handlePointerMove);
    }, [reducedMotion]);

    if (reducedMotion || sparkles.length === 0) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
            {sparkles.map((s) => (
                <div
                    key={s.id}
                    className="fixed mc-cursor-star"
                    style={{ left: `${s.x}px`, top: `${s.y}px`, width: `${s.size}px`, height: `${s.size}px` }}
                >
                    {s.isDot ? (
                        <svg viewBox="0 0 16 16" className="w-full h-full">
                            <circle cx="8" cy="8" r="5" fill={s.color} opacity="0.85" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-[0_0_4px_rgba(59,130,246,0.4)]">
                            <path
                                d="M12 1 L14.8 9.2 L23 12 L14.8 14.8 L12 23 L9.2 14.8 L1 12 L9.2 9.2 Z"
                                fill={s.color}
                            />
                        </svg>
                    )}
                </div>
            ))}
        </div>
    );
}
