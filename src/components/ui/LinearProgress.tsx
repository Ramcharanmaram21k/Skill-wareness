import React from 'react';
import { motion } from 'framer-motion';

/**
 * Premium Linear Progress Component
 * Features gradient fill with shimmer animation
 */

interface LinearProgressProps {
  progress: number;
  height?: number;
  className?: string;
  showLabel?: boolean;
  variant?: 'default' | 'gradient' | 'success' | 'warning';
}

export const LinearProgress: React.FC<LinearProgressProps> = ({
  progress,
  height = 8,
  className = '',
  showLabel = false,
  variant = 'gradient'
}) => {
  const gradients = {
    default: 'linear-gradient(90deg, #3b82f6 0%, #6366f1 100%)',
    gradient: 'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)',
    success: 'linear-gradient(90deg, #10b981 0%, #14b8a6 100%)',
    warning: 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)'
  };

  return (
    <div className={`w-full ${className}`}>
      <div
        className="w-full bg-gray-100 rounded-full overflow-hidden relative"
        style={{ height }}
      >
        {/* Progress bar */}
        <motion.div
          className="h-full rounded-full relative overflow-hidden"
          style={{
            background: gradients[variant]
          }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              delay: 1.2,
              duration: 0.8,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Background pattern for depth */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)'
          }}
        />
      </div>

      {showLabel && (
        <motion.div
          className="flex justify-between items-center mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-xs text-gray-500">Progress</span>
          <span className="text-sm font-semibold text-gray-700">{progress}% completed</span>
        </motion.div>
      )}
    </div>
  );
};
