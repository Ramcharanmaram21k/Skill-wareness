/**
 * EmptyState Component
 * ====================
 * Friendly empty state with illustration and CTA.
 * Used when no data is available.
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
    /** Icon to display */
    icon: LucideIcon;
    /** Title text */
    title: string;
    /** Description text */
    description: string;
    /** Optional CTA button text */
    actionText?: string;
    /** Optional CTA click handler */
    onAction?: () => void;
    /** Color theme */
    variant?: 'default' | 'success' | 'warning';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
    icon: Icon,
    title,
    description,
    actionText,
    onAction,
    variant = 'default',
}) => {
    const variantStyles = {
        default: {
            iconBg: 'from-blue-500 to-indigo-600',
            iconGlow: 'rgba(59, 130, 246, 0.25)',
            buttonGradient: 'from-blue-600 to-indigo-600',
        },
        success: {
            iconBg: 'from-emerald-500 to-teal-600',
            iconGlow: 'rgba(16, 185, 129, 0.25)',
            buttonGradient: 'from-emerald-600 to-teal-600',
        },
        warning: {
            iconBg: 'from-amber-500 to-orange-600',
            iconGlow: 'rgba(245, 158, 11, 0.25)',
            buttonGradient: 'from-amber-600 to-orange-600',
        },
    };

    const style = variantStyles[variant];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center py-16 px-4 text-center"
            role="status"
            aria-live="polite"
        >
            {/* Icon */}
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${style.iconBg} flex items-center justify-center mb-6 shadow-xl`}
                style={{
                    boxShadow: `0 20px 40px ${style.iconGlow}`,
                }}
            >
                <Icon className="w-12 h-12 text-white" aria-hidden="true" />
            </motion.div>

            {/* Text */}
            <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl md:text-3xl font-black text-gray-900 mb-3"
            >
                {title}
            </motion.h3>

            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-600 text-base md:text-lg max-w-md leading-relaxed mb-8"
            >
                {description}
            </motion.p>

            {/* CTA Button */}
            {actionText && onAction && (
                <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onAction}
                    className={`
                        px-8 py-4 bg-gradient-to-r ${style.buttonGradient}
                        text-white font-bold rounded-xl shadow-lg hover:shadow-xl
                        transition-all duration-300 focus-ring min-h-[48px]
                    `}
                    type="button"
                >
                    {actionText}
                </motion.button>
            )}
        </motion.div>
    );
};

export default EmptyState;
