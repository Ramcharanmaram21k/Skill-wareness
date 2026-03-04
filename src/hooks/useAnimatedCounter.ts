/**
 * useAnimatedCounter Hook
 * =======================
 * A performant, reusable hook for animating number counters
 * with easing and intersection observer support.
 */

import { useState, useEffect, useRef } from 'react';

interface UseAnimatedCounterOptions {
    /** Final value to count to */
    end: number;
    /** Starting value (default: 0) */
    start?: number;
    /** Animation duration in ms (default: 2000) */
    duration?: number;
    /** Delay before starting in ms (default: 0) */
    delay?: number;
    /** Whether animation should trigger (default: true) */
    isActive?: boolean;
    /** Decimal places to show (default: 0) */
    decimals?: number;
    /** Easing function (default: easeOutQuart) */
    easing?: (t: number) => number;
}

// Easing functions
const easings = {
    easeOutQuart: (t: number): number => 1 - Math.pow(1 - t, 4),
    easeOutExpo: (t: number): number => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
    easeInOutCubic: (t: number): number =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    linear: (t: number): number => t,
};

export const useAnimatedCounter = ({
    end,
    start = 0,
    duration = 2000,
    delay = 0,
    isActive = true,
    decimals = 0,
    easing = easings.easeOutQuart,
}: UseAnimatedCounterOptions): number => {
    const [count, setCount] = useState(start);
    const animationRef = useRef<number | null>(null);
    const startTimeRef = useRef<number | null>(null);
    const hasAnimated = useRef(false);

    // Store animation params in a ref to avoid recreation
    const paramsRef = useRef({ start, end, duration, decimals, easing });

    // Update ref in an effect to avoid accessing refs during render
    useEffect(() => {
        paramsRef.current = { start, end, duration, decimals, easing };
    }, [start, end, duration, decimals, easing]);

    useEffect(() => {
        if (!isActive || hasAnimated.current) return;

        const runAnimation = (timestamp: number) => {
            const { start, end, duration, decimals, easing } = paramsRef.current;

            if (!startTimeRef.current) {
                startTimeRef.current = timestamp;
            }

            const elapsed = timestamp - startTimeRef.current;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easing(progress);
            const currentValue = start + (end - start) * easedProgress;

            setCount(
                decimals > 0
                    ? parseFloat(currentValue.toFixed(decimals))
                    : Math.floor(currentValue)
            );

            if (progress < 1) {
                animationRef.current = requestAnimationFrame(runAnimation);
            }
        };

        const timeoutId = setTimeout(() => {
            hasAnimated.current = true;
            startTimeRef.current = null;
            animationRef.current = requestAnimationFrame(runAnimation);
        }, delay);

        return () => {
            clearTimeout(timeoutId);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [isActive, delay]);

    // Reset if end value changes significantly
    useEffect(() => {
        if (hasAnimated.current && Math.abs(count - end) > 0.01) {
            hasAnimated.current = false;
            startTimeRef.current = null;
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
            // Trigger re-animation via the first effect
        }
    }, [end, count]);

    return count;
};

export { easings };
export default useAnimatedCounter;
