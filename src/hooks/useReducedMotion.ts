/**
 * useReducedMotion Hook
 * =====================
 * Detects user's motion preference for accessibility.
 * All animations should respect this preference.
 */

import { useSyncExternalStore } from 'react';

// Check if we're on the server (SSR)
const getServerSnapshot = (): boolean => false;

// Subscribe to media query changes
const subscribe = (callback: () => void): (() => void) => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addEventListener('change', callback);
    return () => mediaQuery.removeEventListener('change', callback);
};

// Get the current value from the media query
const getSnapshot = (): boolean => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const useReducedMotion = (): boolean => {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
};

export default useReducedMotion;
