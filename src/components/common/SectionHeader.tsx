/**
 * SectionHeader Component
 * =======================
 * Consistent section headers with badges, titles, and subtitles.
 * Supports icon display and gradient accents.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface SectionHeaderProps {
    /** Main title text */
    title: string;
    /** Optional subtitle text */
    subtitle?: string;
    /** Optional badge text */
    badge?: string;
    /** Icon component to display */
    icon?: LucideIcon;
    /** Gradient color class for icon background */
    iconGradient?: string;
    /** Alignment */
    align?: 'left' | 'center';
    /** Additional class names */
    className?: string;
    /** Whether to animate on scroll */
    animate?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
    title,
    subtitle,
    badge,
    icon: Icon,
    iconGradient = 'from-blue-500 to-indigo-600',
    align = 'left',
    className = '',
    animate = true,
}) => {
    const { ref, isVisible } = useIntersectionObserver({ triggerOnce: true });

    const alignClasses = align === 'center' ? 'text-center items-center' : 'text-left items-start';

    const content = (
        <div className={`flex flex-col ${alignClasses} ${className}`}>
            {/* Badge */}
            {badge && (
                <motion.div
                    initial={animate ? { opacity: 0, y: -10 } : false}
                    animate={isVisible || !animate ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 text-sm font-medium mb-4 w-fit"
                >
                    <Sparkles className="w-4 h-4" />
                    <span>{badge}</span>
                </motion.div>
            )}

            {/* Title with optional icon */}
            <div className={`flex items-center gap-4 mb-2 ${align === 'center' ? 'justify-center' : ''}`}>
                {Icon && (
                    <motion.div
                        initial={animate ? { opacity: 0, scale: 0.5 } : false}
                        animate={isVisible || !animate ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${iconGradient} flex items-center justify-center text-white shadow-lg`}
                    >
                        <Icon className="w-6 h-6" />
                    </motion.div>
                )}
                <motion.h2
                    initial={animate ? { opacity: 0, y: 20 } : false}
                    animate={isVisible || !animate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800"
                >
                    {title}
                </motion.h2>
            </div>

            {/* Subtitle */}
            {subtitle && (
                <motion.p
                    initial={animate ? { opacity: 0, y: 20 } : false}
                    animate={isVisible || !animate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="text-gray-500 text-base md:text-lg max-w-xl"
                >
                    {subtitle}
                </motion.p>
            )}
        </div>
    );

    if (animate) {
        return <div ref={ref}>{content}</div>;
    }

    return content;
};

export default SectionHeader;
