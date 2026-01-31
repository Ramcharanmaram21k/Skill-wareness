import React from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Lock, Trophy } from 'lucide-react';
import type { Milestone } from '@/types';
import { useApp } from '@/context/AppContext';

/**
 * Premium Milestone Timeline Component
 * Features animated cards, gradient connectors, and achievement effects
 */

interface MilestoneTimelineProps {
  milestones: Milestone[];
}

export const MilestoneTimeline: React.FC<MilestoneTimelineProps> = ({ milestones }) => {
  const { language } = useApp();

  return (
    <div className="relative">
      {/* Animated gradient line */}
      <div className="absolute left-6 top-0 bottom-0 w-1 overflow-hidden rounded-full">
        <motion.div
          className="h-full w-full"
          style={{
            background: 'linear-gradient(180deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)',
            transformOrigin: 'top'
          }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <div className="space-y-6">
        {milestones.map((milestone, index) => {
          const title = milestone.titleTranslations[language as keyof typeof milestone.titleTranslations] || milestone.title;
          const isLast = index === milestones.length - 1;

          return (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-start gap-5"
            >
              {/* Icon container with effects */}
              <div className="relative">
                {/* Glow effect for current/completed */}
                {(milestone.isCompleted || milestone.isCurrent) && (
                  <motion.div
                    className={`absolute inset-0 rounded-full blur-lg ${milestone.isCompleted ? 'bg-emerald-400/50' : 'bg-blue-400/50'
                      }`}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.5, 0.8, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                )}

                {/* Icon circle */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`
                    relative z-10 w-12 h-12 rounded-xl flex items-center justify-center
                    shadow-lg transition-all duration-300
                    ${milestone.isCompleted
                      ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-emerald-500/25'
                      : milestone.isCurrent
                        ? 'bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-blue-500/25 ring-4 ring-blue-100'
                        : 'bg-gray-100 text-gray-400'
                    }
                  `}
                >
                  {milestone.isCompleted ? (
                    <Check className="w-6 h-6" strokeWidth={3} />
                  ) : milestone.isCurrent ? (
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-6 h-6" />
                    </motion.div>
                  ) : isLast ? (
                    <Trophy className="w-6 h-6" />
                  ) : (
                    <Lock className="w-5 h-5" />
                  )}
                </motion.div>
              </div>

              {/* Content card */}
              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                className={`
                  flex-1 rounded-2xl p-5 transition-all duration-300 cursor-pointer
                  ${milestone.isCompleted
                    ? 'bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 hover:shadow-lg hover:shadow-emerald-100'
                    : milestone.isCurrent
                      ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 hover:shadow-lg hover:shadow-blue-100'
                      : 'bg-gray-50 border border-gray-200 hover:bg-white'
                  }
                `}
              >
                <div className="flex items-center gap-4">
                  {/* Emoji icon */}
                  <motion.span
                    className="text-3xl"
                    whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    {milestone.icon}
                  </motion.span>

                  <div className="flex-1">
                    <p className={`font-semibold text-lg ${milestone.isCompleted || milestone.isCurrent
                      ? 'text-gray-800'
                      : 'text-gray-400'
                      }`}>
                      {title}
                    </p>

                    {milestone.date && (
                      <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                        {milestone.date.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                    )}

                    {milestone.isCurrent && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-3"
                      >
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-blue-500 text-white">
                          <Sparkles className="w-3 h-3" />
                          In Progress
                        </span>
                      </motion.div>
                    )}

                    {milestone.isCompleted && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="mt-3"
                      >
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500 text-white">
                          <Check className="w-3 h-3" />
                          Completed
                        </span>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
