/**
 * useIntersectionObserver Hook
 * ============================
 * A performant hook for triggering animations when elements
 * enter the viewport. Supports customizable thresholds and margins.
 */

import { useState, useEffect, useRef, useCallback } from 'react';

interface UseIntersectionObserverOptions {
    /** Threshold(s) at which to trigger (0-1) */
    threshold?: number | number[];
    /** Root margin for early/late triggering */
    rootMargin?: string;
    /** Whether to only trigger once */
    triggerOnce?: boolean;
    /** Delay before setting isVisible to true (for stagger effects) */
    delay?: number;
    /** Skip observation (for conditional rendering) */
    skip?: boolean;
}

interface UseIntersectionObserverReturn {
    ref: React.RefCallback<HTMLElement>;
    isVisible: boolean;
    entry: IntersectionObserverEntry | null;
}

export const useIntersectionObserver = ({
    threshold = 0.1,
    rootMargin = '-50px',
    triggerOnce = true,
    delay = 0,
    skip = false,
}: UseIntersectionObserverOptions = {}): UseIntersectionObserverReturn => {
    const [isVisible, setIsVisible] = useState(false);
    const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
    const elementRef = useRef<HTMLElement | null>(null);
    const observerRef = useRef<IntersectionObserver | null>(null);
    const hasTriggered = useRef(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const ref = useCallback((node: HTMLElement | null) => {
        // Cleanup previous observer
        if (observerRef.current) {
            observerRef.current.disconnect();
        }
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        elementRef.current = node;

        if (!node || skip) return;

        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        if (prefersReducedMotion) {
            setIsVisible(true);
            return;
        }

        observerRef.current = new IntersectionObserver(
            (entries) => {
                const [observerEntry] = entries;
                setEntry(observerEntry);

                if (observerEntry.isIntersecting) {
                    if (triggerOnce && hasTriggered.current) return;

                    hasTriggered.current = true;

                    if (delay > 0) {
                        timeoutRef.current = setTimeout(() => {
                            setIsVisible(true);
                        }, delay);
                    } else {
                        setIsVisible(true);
                    }

                    if (triggerOnce && observerRef.current) {
                        observerRef.current.disconnect();
                    }
                } else if (!triggerOnce) {
                    setIsVisible(false);
                }
            },
            { threshold, rootMargin }
        );

        observerRef.current.observe(node);
    }, [threshold, rootMargin, triggerOnce, delay, skip]);

    useEffect(() => {
        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return { ref, isVisible, entry };
};

export default useIntersectionObserver;
