/**
 * OfflineIndicator Component
 * ===========================
 * Shows connection status with smooth transitions.
 * Critical for rural India where network is unreliable.
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff, Wifi, AlertCircle } from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [showMessage, setShowMessage] = useState(false);

    useEffect(() => {
        const handleOnline = () => {
            setIsOnline(true);
            setShowMessage(true);
            // Hide "back online" message after 3 seconds
            setTimeout(() => setShowMessage(false), 3000);
        };

        const handleOffline = () => {
            setIsOnline(false);
            setShowMessage(true);
        };

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        // Show initial state if offline
        if (!navigator.onLine) {
            setShowMessage(true);
        }

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    return (
        <AnimatePresence>
            {showMessage && (
                <motion.div
                    initial={{ opacity: 0, y: -100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -100 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] max-w-md w-[calc(100%-2rem)]"
                    role="status"
                    aria-live="assertive"
                    aria-atomic="true"
                >
                    <div
                        className={`
                            relative overflow-hidden rounded-2xl shadow-2xl
                            ${
                                isOnline
                                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600'
                                    : 'bg-gradient-to-r from-amber-500 to-orange-600'
                            }
                            text-white
                        `}
                    >
                        {/* Background decoration */}
                        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                            <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                        </div>

                        <div className="relative z-10 p-4 flex items-center gap-4">
                            {/* Icon */}
                            <motion.div
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: 'spring', stiffness: 200 }}
                                className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 shadow-lg"
                            >
                                {isOnline ? (
                                    <Wifi className="w-6 h-6" aria-hidden="true" />
                                ) : (
                                    <WifiOff className="w-6 h-6" aria-hidden="true" />
                                )}
                            </motion.div>

                            {/* Message */}
                            <div className="flex-1 min-w-0">
                                <motion.p
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="font-bold text-base mb-1"
                                >
                                    {isOnline ? 'Back Online! ✓' : 'No Internet Connection'}
                                </motion.p>
                                <motion.p
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-sm text-white/90 leading-tight"
                                >
                                    {isOnline
                                        ? 'Your progress will sync automatically'
                                        : 'You can continue learning. Progress will save when connected.'}
                                </motion.p>
                            </div>

                            {/* Warning icon for offline */}
                            {!isOnline && (
                                <motion.div
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 0.5, repeat: 3 }}
                                >
                                    <AlertCircle className="w-5 h-5 text-white/90" aria-hidden="true" />
                                </motion.div>
                            )}
                        </div>

                        {/* Progress bar for auto-dismiss */}
                        {isOnline && (
                            <motion.div
                                className="absolute bottom-0 left-0 right-0 h-1 bg-white/30"
                                initial={{ scaleX: 1 }}
                                animate={{ scaleX: 0 }}
                                transition={{ duration: 3, ease: 'linear' }}
                                style={{ transformOrigin: 'left' }}
                                aria-hidden="true"
                            />
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default OfflineIndicator;
