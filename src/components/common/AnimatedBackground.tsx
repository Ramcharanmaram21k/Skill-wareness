/**
 * AnimatedBackground Component
 * ============================
 * Premium floating blob background with performance optimizations.
 * Uses CSS animations instead of JS for better performance.
 * Conditionally renders blobs based on visibility.
 */

import React, { memo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface AnimatedBackgroundProps {
    /** Dashboard variant for color theming */
    variant?: 'student' | 'facilitator' | 'government' | 'neutral';
    /** Whether to show the animated blobs */
    showBlobs?: boolean;
    /** Custom class names */
    className?: string;
    /** Intensity of the blur effect */
    blurIntensity?: 'low' | 'medium' | 'high';
}

const blobColors = {
    student: [
        'rgba(59, 130, 246, 0.25)',
        'rgba(99, 102, 241, 0.25)',
        'rgba(139, 92, 246, 0.2)',
    ],
    facilitator: [
        'rgba(16, 185, 129, 0.25)',
        'rgba(20, 184, 166, 0.25)',
        'rgba(6, 182, 212, 0.2)',
    ],
    government: [
        'rgba(139, 92, 246, 0.25)',
        'rgba(124, 58, 237, 0.25)',
        'rgba(109, 40, 217, 0.2)',
    ],
    neutral: [
        'rgba(59, 130, 246, 0.2)',
        'rgba(16, 185, 129, 0.2)',
        'rgba(245, 158, 11, 0.15)',
    ],
};

const blurValues = {
    low: '40px',
    medium: '60px',
    high: '80px',
};

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = memo(({
    variant = 'neutral',
    showBlobs = true,
    className = '',
    blurIntensity = 'medium',
}) => {
    const prefersReducedMotion = useReducedMotion();
    const [isVisible, setIsVisible] = useState(false);

    // Delay blob rendering for initial page load performance
    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    if (!showBlobs || !isVisible) return null;

    const colors = blobColors[variant];
    const blur = blurValues[blurIntensity];

    return (
        <div
            className={`fixed inset-0 -z-10 overflow-hidden pointer-events-none ${className}`}
            aria-hidden="true"
        >
            {/* Blob 1 - Top Left */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    width: '500px',
                    height: '500px',
                    background: `radial-gradient(circle, ${colors[0]} 0%, transparent 70%)`,
                    filter: `blur(${blur})`,
                    top: '-150px',
                    left: '-150px',
                    willChange: 'transform',
                }}
                animate={
                    prefersReducedMotion
                        ? {}
                        : {
                            x: [0, 30, -20, 0],
                            y: [0, -40, 20, 0],
                            scale: [1, 1.1, 0.95, 1],
                        }
                }
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            {/* Blob 2 - Bottom Right */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    width: '450px',
                    height: '450px',
                    background: `radial-gradient(circle, ${colors[1]} 0%, transparent 70%)`,
                    filter: `blur(${blur})`,
                    bottom: '-100px',
                    right: '-100px',
                    willChange: 'transform',
                }}
                animate={
                    prefersReducedMotion
                        ? {}
                        : {
                            x: [0, -30, 20, 0],
                            y: [0, 30, -20, 0],
                            scale: [1, 0.9, 1.1, 1],
                        }
                }
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 2,
                }}
            />

            {/* Blob 3 - Center */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    width: '350px',
                    height: '350px',
                    background: `radial-gradient(circle, ${colors[2]} 0%, transparent 70%)`,
                    filter: `blur(${blur})`,
                    top: '40%',
                    left: '40%',
                    transform: 'translate(-50%, -50%)',
                    willChange: 'transform',
                }}
                animate={
                    prefersReducedMotion
                        ? {}
                        : {
                            x: [0, 40, -30, 0],
                            y: [0, -30, 40, 0],
                            scale: [1, 1.15, 0.9, 1],
                        }
                }
                transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 4,
                }}
            />
        </div>
    );
});

AnimatedBackground.displayName = 'AnimatedBackground';

export default AnimatedBackground;
