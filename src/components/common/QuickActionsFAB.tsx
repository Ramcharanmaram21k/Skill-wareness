/**
 * QuickActionsFAB Component
 * ==========================
 * Floating Action Button for quick access to common actions.
 * Mobile-first speed dial for frequently used features.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, BookOpen, Target, HelpCircle, X } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface QuickAction {
    icon: React.ReactNode;
    label: string;
    color: string;
    onClick: () => void;
}

interface QuickActionsFABProps {
    actions?: QuickAction[];
    className?: string;
}

export const QuickActionsFAB: React.FC<QuickActionsFABProps> = ({
    actions,
    className = '',
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const prefersReducedMotion = useReducedMotion();

    // Default actions if none provided
    const defaultActions: QuickAction[] = [
        {
            icon: <BookOpen className="w-5 h-5" />,
            label: 'Resume Learning',
            color: 'from-blue-500 to-indigo-600',
            onClick: () => console.log('Resume Learning'),
        },
        {
            icon: <Target className="w-5 h-5" />,
            label: 'Set Goal',
            color: 'from-emerald-500 to-teal-600',
            onClick: () => console.log('Set Goal'),
        },
        {
            icon: <HelpCircle className="w-5 h-5" />,
            label: 'Get Help',
            color: 'from-purple-500 to-pink-600',
            onClick: () => console.log('Get Help'),
        },
    ];

    const actionList = actions || defaultActions;

    const handleActionClick = (action: QuickAction) => {
        action.onClick();
        setIsOpen(false);
    };

    return (
        <div className={`fixed bottom-24 right-4 sm:right-6 z-40 ${className}`}>
            {/* Action buttons */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col gap-3 mb-4"
                    >
                        {actionList.map((action, index) => (
                            <motion.div
                                key={action.label}
                                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20, scale: 0.8 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                                transition={{
                                    delay: prefersReducedMotion ? 0 : index * 0.05,
                                    type: 'spring',
                                    stiffness: 400,
                                    damping: 25,
                                }}
                                className="flex items-center gap-3"
                            >
                                {/* Label */}
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ delay: index * 0.05 + 0.1 }}
                                    className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg whitespace-nowrap"
                                >
                                    {action.label}
                                </motion.div>

                                {/* Action button */}
                                <motion.button
                                    onClick={() => handleActionClick(action)}
                                    whileHover={{ scale: 1.05, rotate: 5 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`
                                        w-14 h-14 rounded-full bg-gradient-to-br ${action.color}
                                        text-white shadow-xl hover:shadow-2xl
                                        flex items-center justify-center
                                        transition-shadow duration-300 focus-ring
                                    `}
                                    type="button"
                                    aria-label={action.label}
                                >
                                    {action.icon}
                                </motion.button>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main FAB button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`
                    w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700
                    text-white shadow-2xl hover:shadow-blue-500/50
                    flex items-center justify-center
                    transition-all duration-300 focus-ring
                    ${isOpen ? 'rotate-45' : ''}
                `}
                style={{
                    boxShadow: isOpen 
                        ? '0 20px 60px rgba(59, 130, 246, 0.4)' 
                        : '0 10px 40px rgba(59, 130, 246, 0.3)',
                }}
                type="button"
                aria-label={isOpen ? 'Close quick actions' : 'Open quick actions'}
                aria-expanded={isOpen}
                aria-controls="quick-actions-menu"
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{ opacity: 0, rotate: -90 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: 90 }}
                            transition={{ duration: 0.2 }}
                        >
                            <X className="w-7 h-7" aria-hidden="true" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="open"
                            initial={{ opacity: 0, rotate: -90 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: 90 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Plus className="w-7 h-7" aria-hidden="true" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Backdrop for mobile */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm -z-10"
                        aria-hidden="true"
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default QuickActionsFAB;
