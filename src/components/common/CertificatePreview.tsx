/**
 * CertificatePreview Component
 * =============================
 * Beautiful certificate preview modal for course completions.
 * Shareable and downloadable.
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Download, Share2, X, Sparkles } from 'lucide-react';

interface CertificatePreviewProps {
    isOpen: boolean;
    onClose: () => void;
    userName: string;
    courseName: string;
    completionDate: string;
    certificateId?: string;
}

export const CertificatePreview: React.FC<CertificatePreviewProps> = ({
    isOpen,
    onClose,
    userName,
    courseName,
    completionDate,
    certificateId = 'CERT-2026-' + Date.now(),
}) => {
    const handleDownload = () => {
        // In production, this would trigger actual certificate download
        console.log('Downloading certificate...');
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Course Completion Certificate',
                    text: `I just completed "${courseName}" on Financial Literacy Platform!`,
                    url: window.location.href,
                });
            } catch (err) {
                console.log('Share cancelled or failed');
            }
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    >
                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
                            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                            exit={{ opacity: 0, scale: 0.9, rotateY: 15 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-3xl w-full"
                            style={{ perspective: '1000px' }}
                        >
                            {/* Close button */}
                            <button
                                onClick={onClose}
                                className="absolute -top-4 -right-4 z-10 p-3 bg-white rounded-full shadow-2xl hover:bg-gray-100 transition-colors focus-ring"
                                aria-label="Close certificate"
                                type="button"
                            >
                                <X className="w-5 h-5 text-gray-600" />
                            </button>

                            {/* Certificate */}
                            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-gradient">
                                {/* Decorative border gradient */}
                                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 -z-10" style={{ padding: '8px' }} />

                                {/* Content */}
                                <div className="relative bg-white p-12 sm:p-16">
                                    {/* Background pattern */}
                                    <div className="absolute inset-0 opacity-5" style={{
                                        backgroundImage: 'radial-gradient(circle at 20px 20px, #3b82f6 1px, transparent 1px)',
                                        backgroundSize: '40px 40px'
                                    }} />

                                    {/* Corner decorations */}
                                    <div className="absolute top-8 left-8 w-16 h-16 border-l-4 border-t-4 border-amber-400 rounded-tl-2xl" />
                                    <div className="absolute top-8 right-8 w-16 h-16 border-r-4 border-t-4 border-amber-400 rounded-tr-2xl" />
                                    <div className="absolute bottom-8 left-8 w-16 h-16 border-l-4 border-b-4 border-amber-400 rounded-bl-2xl" />
                                    <div className="absolute bottom-8 right-8 w-16 h-16 border-r-4 border-b-4 border-amber-400 rounded-br-2xl" />

                                    {/* Header */}
                                    <div className="relative text-center mb-8">
                                        <motion.div
                                            initial={{ scale: 0, rotate: -180 }}
                                            animate={{ scale: 1, rotate: 0 }}
                                            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                                            className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-6 shadow-xl ring-8 ring-amber-100"
                                        >
                                            <Award className="w-12 h-12 text-white" />
                                        </motion.div>

                                        <motion.h1
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.3 }}
                                            className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 mb-2"
                                        >
                                            Certificate of Completion
                                        </motion.h1>
                                        <motion.div
                                            initial={{ opacity: 0, scaleX: 0 }}
                                            animate={{ opacity: 1, scaleX: 1 }}
                                            transition={{ delay: 0.4 }}
                                            className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto rounded-full"
                                        />
                                    </div>

                                    {/* Body */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                        className="text-center space-y-6"
                                    >
                                        <p className="text-lg text-gray-600 font-medium">
                                            This certifies that
                                        </p>

                                        <h2 className="text-4xl sm:text-5xl font-black text-gray-900 py-4">
                                            {userName}
                                        </h2>

                                        <p className="text-lg text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
                                            has successfully completed the course
                                        </p>

                                        <h3 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 px-8">
                                            {courseName}
                                        </h3>

                                        <div className="pt-6 flex items-center justify-center gap-8">
                                            <div className="text-center">
                                                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">
                                                    Date
                                                </p>
                                                <p className="text-gray-900 font-bold">{completionDate}</p>
                                            </div>
                                            <div className="w-px h-12 bg-gray-300" />
                                            <div className="text-center">
                                                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">
                                                    Certificate ID
                                                </p>
                                                <p className="text-gray-900 font-mono font-bold text-sm">{certificateId}</p>
                                            </div>
                                        </div>
                                    </motion.div>

                                    {/* Footer decoration */}
                                    <motion.div
                                        initial={{ opacity: 0, scaleX: 0 }}
                                        animate={{ opacity: 1, scaleX: 1 }}
                                        transition={{ delay: 0.6 }}
                                        className="mt-12 pt-8 border-t-2 border-dashed border-gray-300 flex items-center justify-center gap-4"
                                    >
                                        <Sparkles className="w-5 h-5 text-amber-500" />
                                        <p className="text-sm text-gray-500 font-medium italic">
                                            Empowering communities through financial education
                                        </p>
                                        <Sparkles className="w-5 h-5 text-amber-500" />
                                    </motion.div>
                                </div>
                            </div>

                            {/* Action buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                                className="flex gap-4 mt-6 justify-center"
                            >
                                <motion.button
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleDownload}
                                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-shadow focus-ring"
                                    type="button"
                                >
                                    <Download className="w-5 h-5" />
                                    <span>Download</span>
                                </motion.button>

                                {navigator.share && (
                                    <motion.button
                                        whileHover={{ scale: 1.02, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={handleShare}
                                        className="flex items-center gap-2 px-6 py-3 bg-white text-gray-700 font-bold rounded-xl shadow-lg hover:shadow-xl border-2 border-gray-200 hover:border-gray-300 transition-all focus-ring"
                                        type="button"
                                    >
                                        <Share2 className="w-5 h-5" />
                                        <span>Share</span>
                                    </motion.button>
                                )}
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CertificatePreview;
