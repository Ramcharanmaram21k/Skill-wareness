/**
 * Universal StatCard Component
 * ============================
 * Premium statistics card with animated counters,
 * trend indicators, and hover effects.
 */

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface StatCardProps {
    /** Icon component to display */
    icon: LucideIcon;
    /** Stat label/title */
    label: string;
    /** Stat value (number or string) */
    value: number | string;
    /** Optional suffix (e.g., '%', '+') */
    suffix?: string;
    /** Optional prefix (e.g., '$', '₹') */
    prefix?: string;
    /** Trend percentage (positive or negative) */
    trend?: number;
    /** Gradient class for icon */
    gradient?: string;
    /** Animation delay (for staggering) */
    delay?: number;
    /** Additional class names */
    className?: string;
    /** Compact mode for smaller displays */
    compact?: boolean;
}

export const StatCard: React.FC<StatCardProps> = memo(({
    icon: Icon,
    label,
    value,
    suffix = '',
    prefix = '',
    trend,
    gradient = 'from-blue-500 to-indigo-600',
    delay = 0,
    className = '',
    compact = false,
}) => {
    const { ref, isVisible } = useIntersectionObserver({
        triggerOnce: true,
        delay: delay * 1000,
    });

    const numericValue = typeof value === 'number' ? value : 0;
    const animatedValue = useAnimatedCounter({
        end: numericValue,
        duration: 2500,
        delay: delay * 1000,
        isActive: isVisible,
    });

    const displayValue = typeof value === 'number'
        ? animatedValue.toLocaleString()
        : value;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative ${className}`}
            role="article"
            aria-label={`${label}: ${displayValue}${suffix}${prefix}`}
        >
            {/* Hover glow effect - More subtle */}
            <div
                className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-25 transition-opacity duration-500 blur-2xl bg-gradient-to-br ${gradient}`}
                aria-hidden="true"
            />

            {/* Card content */}
            <div className={`
        relative bg-white/98 backdrop-blur-sm rounded-2xl shadow-md 
        hover:shadow-xl transition-all duration-300 
        border border-gray-100/50 overflow-hidden
        hover:-translate-y-1
        ${compact ? 'p-4' : 'p-5 sm:p-6'}
      `}>
                {/* Top gradient accent - thicker for visibility */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${gradient} rounded-t-2xl`} aria-hidden="true" />

                {/* Icon - improved shadow and interaction */}
                <div
                    className={`
            ${compact ? 'w-11 h-11' : 'w-14 h-14 sm:w-16 sm:h-16'} 
            rounded-2xl flex items-center justify-center mb-3 sm:mb-4 
            shadow-lg group-hover:scale-105 transition-all duration-300
            bg-gradient-to-br ${gradient} ring-2 ring-white/50
          `}
                    aria-hidden="true"
                >
                    <Icon className={`${compact ? 'w-5 h-5' : 'w-7 h-7 sm:w-8 sm:h-8'} text-white drop-shadow-sm`} />
                </div>

                {/* Label - stronger weight for readability */}
                <p className={`text-gray-600 font-semibold mb-2 ${compact ? 'text-xs' : 'text-sm'} tracking-wide uppercase`}>
                    {label}
                </p>

                {/* Value with trend - improved typography */}
                <div className="flex items-end gap-2 sm:gap-3 flex-wrap">
                    <span className={`font-black text-gray-900 tabular-nums ${compact ? 'text-2xl' : 'text-3xl sm:text-4xl'} leading-none`}>
                        {prefix}{displayValue}{suffix}
                    </span>

                    {trend !== undefined && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                            transition={{ delay: delay + 0.3, type: 'spring', stiffness: 200 }}
                            className={`
                flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold shadow-sm
                ${trend >= 0
                                    ? 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200'
                                    : 'bg-red-100 text-red-700 ring-1 ring-red-200'
                                }
              `}
                            role="status"
                            aria-label={`Trend: ${trend >= 0 ? 'up' : 'down'} ${Math.abs(trend)} percent`}
                        >
                            {trend >= 0 ? (
                                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            <span>{Math.abs(trend)}%</span>
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    );
});

StatCard.displayName = 'StatCard';

export default StatCard;
