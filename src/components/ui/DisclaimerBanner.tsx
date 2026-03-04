import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Shield, Info } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getTranslation } from '@/data/courses';

/**
 * Premium Disclaimer Banner Component
 * Trust-building element with clean, professional design
 */

interface DisclaimerBannerProps {
  variant?: 'header' | 'footer' | 'inline' | 'ticker';
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({ variant = 'footer' }) => {
  const { language } = useApp();

  const disclaimer = getTranslation('disclaimer', language);
  const noAdvice = getTranslation('noAdvice', language);

  if (variant === 'inline') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start gap-4 p-5 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 my-4"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-amber-500/25">
          <AlertTriangle className="w-5 h-5 text-white" />
        </div>
        <div>
          <h4 className="font-semibold text-amber-800 mb-1">Important Notice</h4>
          <p className="text-sm text-amber-700">{disclaimer}</p>
        </div>
      </motion.div>
    );
  }

  if (variant === 'header') {
    return (
      <div className="w-full bg-gradient-to-r from-amber-500 to-orange-500 py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-white">
          <Info className="w-4 h-4 flex-shrink-0" />
          <p className="text-sm font-medium text-center">
            {disclaimer}
          </p>
        </div>
      </div>
    );
  }

  // Ticker variant - Scrolling announcement bar
  if (variant === 'ticker') {
    return (
      <div className="w-full bg-amber-50 border-b border-amber-200 overflow-hidden h-10 flex items-center">
        <div className="ticker-wrapper">
          <div className="ticker-content">
            <div className="flex items-center gap-3 whitespace-nowrap px-4">
              <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span className="text-sm font-medium text-amber-900">
                Important Notice: {disclaimer} • This is for educational purposes only • Not professional financial advice
              </span>
            </div>
            {/* Duplicate for seamless loop */}
            <div className="flex items-center gap-3 whitespace-nowrap px-4">
              <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span className="text-sm font-medium text-amber-900">
                Important Notice: {disclaimer} • This is for educational purposes only • Not professional financial advice
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Footer variant - most common
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 py-3 px-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
        <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
          <Shield className="w-3.5 h-3.5 text-white" />
        </div>
        <p className="text-xs sm:text-sm text-white/90 font-medium text-center">
          {noAdvice}
        </p>
      </div>
    </motion.div>
  );
};
