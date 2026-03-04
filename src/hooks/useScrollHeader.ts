/**
 * useScrollHeader Hook
 * =====================
 * Detects scroll position and returns header state.
 * Used for shrinking header on scroll for space efficiency.
 */

import { useState, useEffect } from 'react';

interface UseScrollHeaderOptions {
    /** Scroll threshold to trigger shrink (in pixels) */
    threshold?: number;
    /** Enable scroll direction detection */
    detectDirection?: boolean;
}

interface ScrollHeaderState {
    /** Whether user has scrolled past threshold */
    isScrolled: boolean;
    /** Current scroll position */
    scrollY: number;
    /** Scroll direction */
    direction: 'up' | 'down' | null;
    /** Whether header should be hidden */
    shouldHide: boolean;
}

export const useScrollHeader = (options: UseScrollHeaderOptions = {}): ScrollHeaderState => {
    const { threshold = 50, detectDirection = true } = options;

    const [state, setState] = useState<ScrollHeaderState>({
        isScrolled: false,
        scrollY: 0,
        direction: null,
        shouldHide: false,
    });

    useEffect(() => {
        let lastScrollY = window.scrollY;
        let ticking = false;

        const updateScrollState = () => {
            const scrollY = window.scrollY;
            const isScrolled = scrollY > threshold;

            let direction: 'up' | 'down' | null = null;
            if (detectDirection) {
                if (scrollY > lastScrollY && scrollY > threshold) {
                    direction = 'down';
                } else if (scrollY < lastScrollY) {
                    direction = 'up';
                }
            }

            // Hide header when scrolling down past threshold
            const shouldHide = direction === 'down' && scrollY > threshold * 2;

            setState({
                isScrolled,
                scrollY,
                direction,
                shouldHide,
            });

            lastScrollY = scrollY;
            ticking = false;
        };

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateScrollState);
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        
        // Initial call
        updateScrollState();

        return () => window.removeEventListener('scroll', handleScroll);
    }, [threshold, detectDirection]);

    return state;
};
