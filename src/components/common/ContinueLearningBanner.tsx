/**
 * ContinueLearningBanner Component
 * ================================
 * Sticky banner to encourage users to continue their last activity.
 * Shows progress and provides quick access to resume learning.
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Clock, ChevronRight } from 'lucide-react';

interface ContinueLearningBannerProps {
    /** Whether to show the banner */
    show: boolean;
    /** Course/module name to continue */
    title: string;
    /** Progress percentage */
    progress: number;
    /** Time since last activity */
    lastActive?: string;
    /** Click handler to resume */
    onResume: () => void;
    /** Click handler to dismiss */
    onDismiss: () => void;
}

export const ContinueLearningBanner: React.FC<ContinueLearningBannerProps> = ({
    show,
    title,
    progress,
    lastActive,
    onResume,
    onDismiss,
}) => {
    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0, y: -20, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -20, height: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative overflow-hidden"
                >
                    {/* Background decoration */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                        <div className="absolute -bottom-1/2 -left-1/4 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
                    </div>

                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex items-center justify-between gap-4 flex-wrap">
                            {/* Content */}
                            <div className="flex items-center gap-4 flex-1 min-w-0">
                                {/* Play icon */}
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0"
                                >
                                    <Play className="w-6 h-6 text-white ml-0.5" />
                                </motion.div>

                                {/* Text */}
                                <div className="min-w-0">
                                    <p className="text-white/80 text-sm font-medium">
                                        Continue where you left off
                                    </p>
                                    <p className="text-white font-bold text-lg truncate">
                                        {title}
                                    </p>
                                    <div className="flex items-center gap-3 mt-1">
                                        {/* Progress bar */}
                                        <div className="w-24 h-1.5 bg-white/20 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-white rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${progress}%` }}
                                                transition={{ duration: 0.5, delay: 0.3 }}
                                            />
                                        </div>
                                        <span className="text-white/80 text-xs font-medium">
                                            {progress}% complete
                                        </span>
                                        {lastActive && (
                                            <>
                                                <span className="text-white/40">•</span>
                                                <span className="text-white/60 text-xs flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    {lastActive}
                                                </span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-3">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={onResume}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-blue-600 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                                >
                                    Resume
                                    <ChevronRight className="w-4 h-4" />
                                </motion.button>

                                <button
                                    onClick={onDismiss}
                                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                    aria-label="Dismiss"
                                >
                                    <X className="w-5 h-5 text-white/80" />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ContinueLearningBanner;
