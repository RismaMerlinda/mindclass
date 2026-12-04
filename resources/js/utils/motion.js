import { useState, useEffect, useRef } from 'react';

/**
 * Hook to detect OS/browser prefers-reduced-motion setting.
 */
export function useReducedMotion() {
    const [prefersReduced, setPrefersReduced] = useState(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return false;
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });

    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return;
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = (event) => setPrefersReduced(event.matches);

        if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener('change', onChange);
            return () => mediaQuery.removeEventListener('change', onChange);
        }
        mediaQuery.addListener(onChange);
        return () => mediaQuery.removeListener(onChange);
    }, []);

    return prefersReduced;
}

/**
 * Lightweight IntersectionObserver hook for one-time scroll reveal.
 * Automatically resolves to visible when reduced motion is enabled.
 */
export function useScrollReveal({ threshold = 0.12, rootMargin = '0px 0px -36px 0px' } = {}) {
    const ref = useRef(null);
    const reducedMotion = useReducedMotion();
    const [isVisible, setIsVisible] = useState(reducedMotion);

    useEffect(() => {
        if (reducedMotion) {
            setIsVisible(true);
            return;
        }

        const node = ref.current;
        if (!node || typeof IntersectionObserver === 'undefined') {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold, rootMargin }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [reducedMotion, threshold, rootMargin]);

    return { ref, isVisible, reducedMotion };
}
