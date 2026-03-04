/**
 * StreakCounter Component
 * =======================
 * Animated streak display with fire effects
 * and calendar heatmap modal for detailed view.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Calendar, Trophy, X } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface StreakCounterProps {
    /** Current streak count */
    streak: number;
    /** Best streak ever */
    bestStreak?: number;
    /** Whether today is completed */
    completedToday?: boolean;
    /** Additional class names */
    className?: string;
    /** Size variant */
    size?: 'sm' | 'md' | 'lg';
}

export const StreakCounter: React.FC<StreakCounterProps> = ({
    streak,
    bestStreak,
    completedToday = false,
    className = '',
    size = 'md',
}) => {
    const prefersReducedMotion = useReducedMotion();
    const [showCalendar, setShowCalendar] = useState(false);

    const sizeClasses = {
        sm: { container: 'p-3', icon: 'w-6 h-6', text: 'text-xl', label: 'text-xs' },
        md: { container: 'p-4', icon: 'w-8 h-8', text: 'text-2xl', label: 'text-sm' },
        lg: { container: 'p-6', icon: 'w-10 h-10', text: 'text-3xl', label: 'text-base' },
    };

    const sizes = sizeClasses[size];

    // Generate last 30 days for calendar
    const generateLast30Days = () => {
        const days = [];
        const today = new Date();
        for (let i = 29; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            // Mock completed days (last 'streak' days)
            const isCompleted = i < streak;
            days.push({
                date: date.toISOString().split('T')[0],
                isCompleted,
                dayOfWeek: date.getDay(),
            });
        }
        return days;
    };

    const calendarDays = generateLast30Days();

    return (
        <>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setShowCalendar(true)}
                className={`
            relative overflow-hidden rounded-2xl cursor-pointer
            bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500
            text-white ${sizes.container} ${className}
        `}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setShowCalendar(true);
                    }
                }}
                aria-label={`Current streak: ${streak} days. Click to view calendar.`}
            >
            {/* Animated fire glow effect */}
            {!prefersReducedMotion && streak > 0 && (
                <>
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-orange-600/50 to-transparent"
                        animate={{ opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <motion.div
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-16 bg-yellow-300/30 rounded-full blur-xl"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    />
                </>
            )}

            {/* Content */}
            <div className="relative z-10 flex items-center gap-4">
                {/* Fire icon */}
                <motion.div
                    animate={
                        !prefersReducedMotion && streak > 0
                            ? { rotate: [-5, 5, -5], scale: [1, 1.1, 1] }
                            : {}
                    }
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className={`${sizes.icon}`}
                >
                    <Flame className="w-full h-full drop-shadow-lg" />
                </motion.div>

                {/* Streak info */}
                <div>
                    <div className="flex items-baseline gap-2">
                        <span className={`font-black ${sizes.text}`}>{streak}</span>
                        <span className={`font-semibold ${sizes.label} opacity-90`}>
                            day{streak !== 1 ? 's' : ''} streak
                        </span>
                    </div>

                    {/* Status indicator */}
                    <div className={`flex items-center gap-2 ${sizes.label} mt-1`}>
                        {completedToday ? (
                            <span className="flex items-center gap-1 text-yellow-200">
                                <Calendar className="w-3 h-3" />
                                Today completed!
                            </span>
                        ) : (
                            <span className="text-white/70">
                                Keep it going today!
                            </span>
                        )}
                    </div>
                </div>

                {/* Best streak badge */}
                {bestStreak && bestStreak > streak && (
                    <div className="ml-auto flex flex-col items-center opacity-80">
                        <Trophy className="w-4 h-4 text-yellow-200" />
                        <span className="text-xs font-medium">{bestStreak}</span>
                        <span className="text-[10px] opacity-75">best</span>
                    </div>
                )}
            </div>

            {/* Decorative sparks */}
            {!prefersReducedMotion && streak >= 7 && (
                <>
                    {[...Array(3)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-yellow-200 rounded-full"
                            style={{
                                top: `${20 + i * 15}%`,
                                right: `${10 + i * 5}%`,
                            }}
                            animate={{
                                y: [0, -10, 0],
                                opacity: [0, 1, 0],
                            }}
                            transition={{
                                duration: 1.5,
                                delay: i * 0.3,
                                repeat: Infinity,
                            }}
                        />
                    ))}
                </>
            )}
            </motion.div>

            {/* Calendar Modal */}
            <AnimatePresence>
                {showCalendar && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowCalendar(false)}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                        >
                            {/* Modal */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                onClick={(e) => e.stopPropagation()}
                                className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-2xl max-w-md w-[calc(100%-2rem)] mx-4"
                            >
                                {/* Close button */}
                                <button
                                    onClick={() => setShowCalendar(false)}
                                    className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors focus-ring"
                                    aria-label="Close calendar"
                                    type="button"
                                >
                                    <X className="w-5 h-5 text-gray-500" />
                                </button>

                                {/* Header */}
                                <div className="mb-6">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center shadow-lg">
                                            <Flame className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-black text-gray-900">Your Streak</h3>
                                            <p className="text-sm text-gray-600">Last 30 days</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
                                        <div className="text-3xl font-black text-orange-600 mb-1">{streak}</div>
                                        <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Current</div>
                                    </div>
                                    {bestStreak && (
                                        <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                                            <div className="text-3xl font-black text-amber-600 mb-1">{bestStreak}</div>
                                            <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Best Ever</div>
                                        </div>
                                    )}
                                </div>

                                {/* Calendar grid */}
                                <div className="bg-gray-50 rounded-2xl p-4">
                                    <div className="grid grid-cols-7 gap-1.5">
                                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                                            <div key={i} className="text-center text-xs font-semibold text-gray-400 pb-2">
                                                {day}
                                            </div>
                                        ))}
                                        {/* Padding for alignment */}
                                        {Array.from({ length: calendarDays[0]?.dayOfWeek || 0 }).map((_, i) => (
                                            <div key={`empty-${i}`} />
                                        ))}
                                        {calendarDays.map((day, i) => (
                                            <motion.div
                                                key={day.date}
                                                initial={{ scale: 0, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                transition={{ delay: i * 0.01 }}
                                                className={`
                                                    aspect-square rounded-lg flex items-center justify-center text-xs font-bold
                                                    transition-all cursor-pointer
                                                    ${
                                                        day.isCompleted
                                                            ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md hover:shadow-lg'
                                                            : 'bg-gray-200 text-gray-400 hover:bg-gray-300'
                                                    }
                                                `}
                                                title={day.date}
                                                whileHover={{ scale: 1.1 }}
                                            >
                                                {new Date(day.date).getDate()}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Legend */}
                                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 rounded bg-gradient-to-br from-emerald-500 to-teal-600" />
                                        <span>Completed</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 rounded bg-gray-200" />
                                        <span>Missed</span>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default StreakCounter;
