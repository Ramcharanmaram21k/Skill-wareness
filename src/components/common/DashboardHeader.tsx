/**
 * DashboardHeader Component
 * =========================
 * Consistent header for all dashboard views with
 * logo, user info, and navigation actions.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { LogOut, Settings, Bell } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getTranslation } from '@/data/courses';
import { useScrollHeader } from '@/hooks/useScrollHeader';

interface DashboardHeaderProps {
    /** Icon for the dashboard type */
    icon: LucideIcon;
    /** Gradient class for icon background */
    iconGradient?: string;
    /** Optional notification count */
    notificationCount?: number;
    /** Whether to show settings button */
    showSettings?: boolean;
    /** Custom class names */
    className?: string;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
    icon: Icon,
    iconGradient = 'from-blue-500 to-indigo-600',
    notificationCount,
    showSettings = false,
    className = '',
}) => {
    const { language, user, setCurrentStep } = useApp();
    const { isScrolled } = useScrollHeader({ threshold: 20 });

    const handleLogout = () => {
        setCurrentStep('language');
    };

    return (
        <header
            className={`
        sticky top-0 z-50 bg-white/95 backdrop-blur-xl 
        border-b border-gray-200/50 transition-all duration-300
        ${isScrolled ? 'shadow-md' : 'shadow-sm'} ${className}
      `}
            role="banner"
            aria-label="Dashboard header"
        >
            <div className={`
        max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 
        flex items-center justify-between gap-4 transition-all duration-300
        ${isScrolled ? 'py-2' : 'py-3 sm:py-4'}
      `}>
                {/* Logo and User Info - Improved hierarchy with scroll behavior */}
                <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ 
                            scale: isScrolled ? 0.9 : 1,
                            width: isScrolled ? '40px' : '44px',
                            height: isScrolled ? '40px' : '44px',
                        }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className={`
              rounded-2xl bg-gradient-to-br ${iconGradient} 
              flex items-center justify-center shadow-lg flex-shrink-0
              ring-2 ring-white ring-offset-0
            `}
                        style={{
                            boxShadow: `0 8px 24px ${iconGradient.includes('blue')
                                ? 'rgba(59, 130, 246, 0.25)'
                                : iconGradient.includes('emerald')
                                    ? 'rgba(16, 185, 129, 0.25)'
                                    : 'rgba(139, 92, 246, 0.25)'
                                }`,
                        }}
                        role="img"
                        aria-label="Dashboard icon"
                    >
                        <Icon className={`text-white transition-all ${isScrolled ? 'w-5 h-5' : 'w-5 h-5 sm:w-6 sm:h-6'}`} aria-hidden="true" />
                    </motion.div>

                    <div className="min-w-0 flex-1">
                        <motion.h1
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="font-bold text-gray-900 text-base sm:text-lg truncate"
                        >
                            {getTranslation('welcomeBack', language)}
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-sm text-gray-600 font-medium truncate"
                        >
                            {user?.name}
                        </motion.p>
                    </div>
                </div>

                {/* Action Buttons - Improved touch targets and accessibility */}
                <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                    {/* Notification Bell */}
                    {notificationCount !== undefined && (
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="relative p-2.5 sm:p-3 hover:bg-gray-100 rounded-xl transition-all duration-200 group min-w-[44px] min-h-[44px] flex items-center justify-center focus-ring"
                            aria-label={notificationCount > 0 
                                ? `You have ${notificationCount} unread notification${notificationCount > 1 ? 's' : ''}` 
                                : 'Notifications'}
                            type="button"
                        >
                            <Bell
                                className="w-5 h-5 text-gray-600 group-hover:text-gray-900 transition-colors"
                                aria-hidden="true"
                            />
                            {notificationCount > 0 && (
                                <>
                                    <span 
                                        className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" 
                                        aria-hidden="true"
                                    />
                                    {/* Badge with count for larger numbers */}
                                    {notificationCount > 1 && (
                                        <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                                            {notificationCount > 9 ? '9+' : notificationCount}
                                        </span>
                                    )}
                                </>
                            )}
                        </motion.button>
                    )}

                    {/* Settings */}
                    {showSettings && (
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-2.5 sm:p-3 hover:bg-gray-100 rounded-xl transition-all duration-200 group min-w-[44px] min-h-[44px] flex items-center justify-center focus-ring"
                            aria-label="Open settings"
                            type="button"
                        >
                            <Settings
                                className="w-5 h-5 text-gray-600 group-hover:text-gray-900 transition-colors"
                                aria-hidden="true"
                            />
                        </motion.button>
                    )}

                    {/* Logout */}
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleLogout}
                        className="p-2.5 sm:p-3 hover:bg-red-50 rounded-xl transition-all duration-200 group min-w-[44px] min-h-[44px] flex items-center justify-center focus-ring"
                        aria-label={getTranslation('logout', language) || 'Sign out'}
                        type="button"
                    >
                        <LogOut
                            className="w-5 h-5 text-gray-600 group-hover:text-red-600 transition-colors"
                            aria-hidden="true"
                        />
                    </motion.button>
                </div>
            </div>
        </header>
    );
};

export default DashboardHeader;
