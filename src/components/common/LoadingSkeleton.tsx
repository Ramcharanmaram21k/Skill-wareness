/**
 * LoadingSkeleton Component
 * =========================
 * Skeleton screens for better perceived performance.
 * Shows loading placeholders while content loads.
 */

import React from 'react';
import { motion } from 'framer-motion';

interface LoadingSkeletonProps {
    /** Type of skeleton to display */
    variant?: 'card' | 'list' | 'stats' | 'text' | 'avatar' | 'image';
    /** Number of items to show */
    count?: number;
    /** Additional class names */
    className?: string;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
    variant = 'card',
    count = 1,
    className = '',
}) => {
    const skeletons = {
        card: (
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-lg">
                <div className="skeleton h-44 w-full mb-4 rounded-2xl" />
                <div className="skeleton h-6 w-3/4 mb-3 rounded-lg" />
                <div className="skeleton h-4 w-full mb-2 rounded" />
                <div className="skeleton h-4 w-5/6 mb-4 rounded" />
                <div className="skeleton h-12 w-full rounded-xl" />
            </div>
        ),
        list: (
            <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-md mb-4">
                <div className="flex items-center gap-4">
                    <div className="skeleton w-12 h-12 rounded-xl flex-shrink-0" />
                    <div className="flex-1">
                        <div className="skeleton h-5 w-3/4 mb-2 rounded" />
                        <div className="skeleton h-4 w-1/2 rounded" />
                    </div>
                </div>
            </div>
        ),
        stats: (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-lg">
                <div className="skeleton w-14 h-14 rounded-2xl mb-4" />
                <div className="skeleton h-4 w-24 mb-3 rounded" />
                <div className="skeleton h-8 w-20 rounded-lg" />
            </div>
        ),
        text: (
            <div className={`space-y-2 ${className}`}>
                <div className="skeleton h-4 w-full rounded" />
                <div className="skeleton h-4 w-5/6 rounded" />
                <div className="skeleton h-4 w-4/6 rounded" />
            </div>
        ),
        avatar: (
            <div className="skeleton w-12 h-12 rounded-full" />
        ),
        image: (
            <div className="skeleton w-full h-64 rounded-2xl" />
        ),
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={className}
            role="status"
            aria-label="Loading content"
        >
            {Array.from({ length: count }).map((_, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                >
                    {skeletons[variant]}
                </motion.div>
            ))}
        </motion.div>
    );
};

export default LoadingSkeleton;
