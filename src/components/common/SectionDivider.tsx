/**
 * SectionDivider Component
 * =========================
 * Decorative section separator with gradient.
 * Provides visual rhythm and breathing room.
 */

import React from 'react';
import { motion } from 'framer-motion';

interface SectionDividerProps {
    /** Gradient variant */
    variant?: 'default' | 'success' | 'warning' | 'purple';
    /** Show decorative dots */
    showDots?: boolean;
    /** Additional class names */
    className?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
    variant = 'default',
    showDots = false,
    className = '',
}) => {
    const gradients = {
        default: 'from-blue-500 via-indigo-500 to-purple-500',
        success: 'from-emerald-500 via-teal-500 to-cyan-500',
        warning: 'from-amber-500 via-orange-500 to-red-500',
        purple: 'from-purple-500 via-violet-500 to-indigo-500',
    };

    return (
        <div className={`relative py-8 sm:py-12 ${className}`} role="separator" aria-hidden="true">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {showDots && (
                    <div className="flex items-center justify-center gap-2 mb-4">
                        {[...Array(3)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 0.4 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="w-2 h-2 rounded-full bg-gray-400"
                            />
                        ))}
                    </div>
                )}
                
                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 0.6 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-px w-full bg-gradient-to-r ${gradients[variant]} rounded-full`}
                    style={{ transformOrigin: 'center' }}
                />
            </div>
        </div>
    );
};

export default SectionDivider;
