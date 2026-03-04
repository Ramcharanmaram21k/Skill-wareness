/**
 * ShareAchievement Component
 * ===========================
 * Beautiful shareable achievement cards for social media.
 * Optimized for WhatsApp sharing (critical for India).
 */

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Share2, Download, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface ShareAchievementProps {
    /** Achievement title */
    title: string;
    /** Achievement description */
    description: string;
    /** User name */
    userName: string;
    /** Achievement icon/emoji */
    icon: string;
    /** Achievement type */
    type: 'course' | 'streak' | 'milestone' | 'badge';
    /** Primary color gradient */
    gradient: string;
}

export const ShareAchievement: React.FC<ShareAchievementProps> = ({
    title,
    description,
    userName,
    icon,
    type,
    gradient,
}) => {
    const [copied, setCopied] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    const handleShare = async () => {
        const shareText = `🎉 ${title}\n\n${userName} ${description}\n\nJoin us in learning financial literacy!`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: title,
                    text: shareText,
                });
            } catch (err) {
                console.log('Share cancelled');
            }
        } else {
            // Fallback: Copy to clipboard
            handleCopy();
        }
    };

    const handleCopy = async () => {
        const shareText = `🎉 ${title}\n\n${userName} ${description}\n\nJoin us in learning financial literacy!`;
        
        try {
            await navigator.clipboard.writeText(shareText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy');
        }
    };

    const handleDownload = () => {
        // In production, convert card to image and download
        console.log('Downloading achievement card...');
    };

    return (
        <div className="space-y-6">
            {/* Achievement Card Preview */}
            <motion.div
                ref={cardRef}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`
                    relative overflow-hidden rounded-3xl p-8 sm:p-12 text-white text-center
                    bg-gradient-to-br ${gradient} shadow-2xl
                `}
                style={{ maxWidth: '500px', margin: '0 auto' }}
            >
                {/* Background decoration */}
                <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                    <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute -bottom-1/2 -left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                    {/* Grid pattern */}
                    <div className="absolute inset-0 opacity-10" style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                    }} />
                </div>

                {/* Content */}
                <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                        className="text-7xl mb-6"
                    >
                        {icon}
                    </motion.div>

                    {/* Title */}
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl sm:text-4xl font-black mb-4 drop-shadow-lg"
                    >
                        {title}
                    </motion.h2>

                    {/* Name */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="mb-4"
                    >
                        <div className="inline-block px-6 py-3 bg-white/20 backdrop-blur-sm rounded-2xl shadow-lg">
                            <p className="text-2xl font-bold">{userName}</p>
                        </div>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-white/90 text-lg font-medium mb-6"
                    >
                        {description}
                    </motion.p>

                    {/* Branding */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-8 pt-6 border-t border-white/20"
                    >
                        <p className="text-sm text-white/80 font-medium">
                            Financial Literacy Platform
                        </p>
                        <p className="text-xs text-white/60 mt-1">
                            Empowering communities across India 🇮🇳
                        </p>
                    </motion.div>
                </div>
            </motion.div>

            {/* Share actions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-3 justify-center"
            >
                <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleShare}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-shadow focus-ring min-h-[48px]"
                    type="button"
                >
                    <Share2 className="w-5 h-5" />
                    <span>Share on WhatsApp</span>
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCopy}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-700 font-bold rounded-xl shadow-lg hover:shadow-xl border-2 border-gray-200 hover:border-gray-300 transition-all focus-ring min-h-[48px]"
                    type="button"
                >
                    {copied ? (
                        <>
                            <Check className="w-5 h-5 text-emerald-600" />
                            <span className="text-emerald-600">Copied!</span>
                        </>
                    ) : (
                        <>
                            <Copy className="w-5 h-5" />
                            <span>Copy Text</span>
                        </>
                    )}
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDownload}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors focus-ring min-h-[48px]"
                    type="button"
                >
                    <Download className="w-5 h-5" />
                    <span>Download</span>
                </motion.button>
            </motion.div>
        </div>
    );
};

export default ShareAchievement;
