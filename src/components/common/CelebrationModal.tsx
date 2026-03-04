/**
 * CelebrationModal Component
 * ==========================
 * Beautiful celebration modal with confetti, achievements,
 * and certificate preview for course completions.
 */

import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Share2, Download, X, Sparkles, Trophy, Star, Heart, Copy, Check } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface CelebrationModalProps {
    /** Whether the modal is visible */
    isOpen: boolean;
    /** Close handler */
    onClose: () => void;
    /** Type of celebration */
    type: 'module' | 'course' | 'milestone' | 'streak';
    /** Title text */
    title: string;
    /** Description text */
    description?: string;
    /** User name for certificate */
    userName?: string;
    /** Points or rewards earned */
    points?: number;
    /** Badge earned */
    badge?: {
        name: string;
        icon: React.ReactNode;
    };
}

// Simple confetti particle component
const ConfettiParticle: React.FC<{ delay: number; color: string; index: number }> = ({ delay, color, index }) => {
    const prefersReducedMotion = useReducedMotion();

    // Use deterministic values based on index to avoid impure Math.random() during render
    const { randomX, randomRotate, randomScale, duration } = useMemo(() => {
        // Use index-based seeding for deterministic but varied values
        const seed = index * 0.1;
        return {
            randomX: ((seed * 137.5) % 100),
            randomRotate: ((seed * 720) % 720) - 360,
            randomScale: 0.5 + ((seed * 0.5) % 0.5),
            duration: 3 + ((seed * 2) % 2),
        };
    }, [index]);

    if (prefersReducedMotion) return null;

    return (
        <motion.div
            className="absolute w-3 h-3 rounded-sm"
            style={{
                left: `${randomX}%`,
                top: '-10px',
                backgroundColor: color,
            }}
            initial={{ y: 0, rotate: 0, opacity: 1, scale: randomScale }}
            animate={{
                y: '100vh',
                rotate: randomRotate,
                opacity: [1, 1, 0],
            }}
            transition={{
                duration,
                delay,
                ease: 'easeOut',
            }}
        />
    );
};

const confettiColors = [
    '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b',
    '#10b981', '#06b6d4', '#ef4444', '#84cc16',
];

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
    isOpen,
    onClose,
    type,
    title,
    description,
    userName,
    points,
    badge,
}) => {
    // Derive confetti state from isOpen prop directly to avoid setState in effect
    const prefersReducedMotion = useReducedMotion();
    const [confettiVisible, setConfettiVisible] = useState(false);
    const [copied, setCopied] = useState(false);
    const showConfetti = isOpen && !prefersReducedMotion && confettiVisible;

    useEffect(() => {
        if (!isOpen || prefersReducedMotion) {
            return;
        }
        // Use requestAnimationFrame to defer setState outside effect body
        const frameId = requestAnimationFrame(() => setConfettiVisible(true));
        const timer = setTimeout(() => setConfettiVisible(false), 4000);
        return () => {
            cancelAnimationFrame(frameId);
            clearTimeout(timer);
            // Reset on cleanup
            setConfettiVisible(false);
        };
    }, [isOpen, prefersReducedMotion]);

    const iconMap = {
        module: <Sparkles className="w-12 h-12" />,
        course: <Award className="w-12 h-12" />,
        milestone: <Trophy className="w-12 h-12" />,
        streak: <Star className="w-12 h-12" />,
    };

    const gradientMap = {
        module: 'from-blue-500 to-indigo-600',
        course: 'from-amber-500 to-orange-600',
        milestone: 'from-purple-500 to-pink-600',
        streak: 'from-emerald-500 to-teal-600',
    };

    const handleShare = async () => {
        const shareText = `🎉 ${title}\n\n${userName || 'I'} just achieved this milestone!\n\nJoin the Financial Literacy Platform 🇮🇳`;
        
        if (navigator.share) {
            try {
                await navigator.share({
                    title: title,
                    text: shareText,
                });
            } catch (err) {
                console.log('Share cancelled');
            }
        }
    };

    const handleCopy = async () => {
        const shareText = `🎉 ${title}\n\n${userName || 'I'} just achieved this milestone!\n\nFinancial Literacy Platform`;
        
        try {
            await navigator.clipboard.writeText(shareText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy');
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop with flex centering */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                        aria-hidden="true"
                    >
                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, y: 50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.8, y: 50 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="relative mx-4 w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="celebration-title"
                            onClick={(e) => e.stopPropagation()}
                        >
                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
                            aria-label="Close"
                        >
                            <X className="w-5 h-5 text-gray-500" />
                        </button>

                        {/* Header gradient */}
                        <div className={`h-32 bg-gradient-to-br ${gradientMap[type]} relative overflow-hidden`}>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: 'spring', delay: 0.2 }}
                                    className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white"
                                >
                                    {badge?.icon || iconMap[type]}
                                </motion.div>
                            </div>

                            {/* Decorative circles */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
                            <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-white/10" />
                        </div>

                        {/* Content */}
                        <div className="p-8 text-center">
                            <motion.h2
                                id="celebration-title"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-2xl md:text-3xl font-bold text-gray-800 mb-3"
                            >
                                {title}
                            </motion.h2>

                            {description && (
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-gray-600 mb-6"
                                >
                                    {description}
                                </motion.p>
                            )}

                            {/* Points display */}
                            {points && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.5, type: 'spring' }}
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 font-bold text-lg mb-6"
                                >
                                    <Star className="w-5 h-5 text-amber-500" />
                                    <span>+{points} Points</span>
                                </motion.div>
                            )}

                            {/* Certificate preview for course completion */}
                            {type === 'course' && userName && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="relative p-6 mb-6 rounded-2xl border-2 border-dashed border-gray-200 bg-gradient-to-br from-gray-50 to-white"
                                >
                                    <div className="absolute top-2 left-2">
                                        <Award className="w-6 h-6 text-amber-500" />
                                    </div>
                                    <p className="text-sm text-gray-500 mb-2">Certificate of Completion</p>
                                    <p className="text-xl font-bold text-gray-800">{userName}</p>
                                    <p className="text-sm text-gray-500 mt-2">has successfully completed the course</p>
                                </motion.div>
                            )}

                            {/* Action buttons - Enhanced */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                className="flex flex-col sm:flex-row gap-3 justify-center"
                            >
                                <motion.button
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={onClose}
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl transition-shadow focus-ring min-h-[52px]"
                                    type="button"
                                >
                                    <Heart className="w-5 h-5" />
                                    <span>Continue Learning</span>
                                </motion.button>

                                {type === 'course' && (
                                    <>
                                        <motion.button
                                            whileHover={{ scale: 1.02, y: -2 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => console.log('Download certificate')}
                                            className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-gray-700 font-bold rounded-xl hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300 transition-all shadow-md focus-ring min-h-[52px]"
                                            type="button"
                                        >
                                            <Download className="w-5 h-5" />
                                            <span>Certificate</span>
                                        </motion.button>
                                    </>
                                )}
                                
                                {/* Share button */}
                                <motion.button
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={navigator.share ? handleShare : handleCopy}
                                    className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-gray-700 font-bold rounded-xl hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300 transition-all shadow-md focus-ring min-h-[52px]"
                                    type="button"
                                    aria-label={copied ? 'Copied to clipboard' : 'Share achievement'}
                                >
                                    {copied ? (
                                        <>
                                            <Check className="w-5 h-5 text-emerald-600" />
                                            <span className="text-emerald-600">Copied!</span>
                                        </>
                                    ) : (
                                        <>
                                            {navigator.share ? <Share2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                            <span>Share</span>
                                        </>
                                    )}
                                </motion.button>
                            </motion.div>
                        </div>
                        </motion.div>
                    </motion.div>

                    {/* Confetti container */}
                    {showConfetti && (
                        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
                            {Array.from({ length: 50 }).map((_, i) => (
                                <ConfettiParticle
                                    key={i}
                                    index={i}
                                    delay={i * 0.05}
                                    color={confettiColors[i % confettiColors.length]}
                                />
                            ))}
                        </div>
                    )}
                </>
            )}
        </AnimatePresence>
    );
};

export default CelebrationModal;
