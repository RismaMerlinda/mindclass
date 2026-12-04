import React from 'react';
import { useScrollReveal } from '../../utils/motion';

/**
 * Reusable scroll-reveal wrapper using IntersectionObserver.
 * Respects prefers-reduced-motion automatically.
 */
export default function Reveal({
    children,
    className = '',
    delay = 0,
    direction = 'up',
    as: Component = 'div',
}) {
    const { ref, isVisible, reducedMotion } = useScrollReveal();

    const dirClass =
        direction === 'left'
            ? 'mc-reveal-left'
            : direction === 'right'
            ? 'mc-reveal-right'
            : direction === 'scale'
            ? 'mc-reveal-scale'
            : '';

    return (
        <Component
            ref={ref}
            className={`mc-reveal ${dirClass} ${isVisible ? 'mc-reveal-visible' : ''} ${className}`}
            style={!reducedMotion && delay ? { transitionDelay: `${delay}ms` } : undefined}
        >
            {children}
        </Component>
    );
}
