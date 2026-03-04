/**
 * Premium ScenarioSlider Component
 * ================================
 * Interactive financial scenario slider with custom styling,
 * animated thumb, gradient track, and rich outcome visuals.
 */

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useSpring } from 'framer-motion';
import { Home, GraduationCap, PiggyBank, TrendingUp, Sparkles, IndianRupee } from 'lucide-react';
import type { ScenarioConfig } from '@/types';
import { useApp } from '@/context/AppContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ScenarioSliderProps {
  scenario: ScenarioConfig;
  className?: string;
}

// Visual outcome icons with animation
const OutcomeIcon: React.FC<{
  type: 'house' | 'education' | 'piggybank';
  index: number;
  total: number;
  prefersReducedMotion: boolean;
}> = ({ type, index, total, prefersReducedMotion }) => {
  const icons = {
    house: Home,
    education: GraduationCap,
    piggybank: PiggyBank,
  };

  const colors = {
    house: 'from-emerald-400 to-emerald-600',
    education: 'from-blue-400 to-indigo-600',
    piggybank: 'from-pink-400 to-rose-600',
  };

  const Icon = icons[type];

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { scale: 0, opacity: 0, rotate: -20 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
        delay: index * 0.08
      }}
      className={`
        w-14 h-14 rounded-2xl 
        bg-gradient-to-br ${colors[type]}
        flex items-center justify-center
        shadow-lg relative overflow-hidden
      `}
    >
      {/* Shine effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-white/40" />
      <Icon className="w-7 h-7 text-white relative z-10" />

      {/* Sparkle on last icon */}
      {index === total - 1 && !prefersReducedMotion && (
        <motion.div
          className="absolute -top-1 -right-1"
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: index * 0.08 + 0.2, type: 'spring' }}
        >
          <Sparkles className="w-4 h-4 text-yellow-300 drop-shadow-lg" />
        </motion.div>
      )}
    </motion.div>
  );
};

export const ScenarioSlider: React.FC<ScenarioSliderProps> = ({
  scenario,
  className = ''
}) => {
  const { language } = useApp();
  const [value, setValue] = useState(scenario.defaultValue);
  const sliderRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const title = scenario.titleTranslations[language] || scenario.title;

  // Calculate progress percentage
  const progress = ((value - scenario.minValue) / (scenario.maxValue - scenario.minValue)) * 100;

  // Spring animation for smooth visual feedback
  const springProgress = useSpring(progress, { stiffness: 300, damping: 30 });

  // Update spring when value changes
  useEffect(() => {
    springProgress.set(progress);
  }, [progress, springProgress]);

  // Calculate icon count based on value
  const getIconCount = () => Math.min(Math.ceil((value / scenario.maxValue) * 5), 5);

  // Get outcome message based on scenario type
  const getOutcomeText = () => {
    if (scenario.visualOutcome === 'education') {
      if (value >= scenario.maxValue * 0.8) {
        return '🎓 Your child will have excellent education opportunities!';
      } else if (value >= scenario.maxValue * 0.5) {
        return '📚 Building towards a strong educational foundation';
      }
      return '📖 Every step helps your child\'s future';
    }

    if (scenario.visualOutcome === 'house') {
      if (value >= scenario.maxValue * 0.8) {
        return '🏡 Your dream home is within reach!';
      } else if (value >= scenario.maxValue * 0.5) {
        return '🏠 Making steady progress towards your home';
      }
      return '🏗️ Building the foundation for your dream';
    }

    // Default for piggybank/savings
    if (value >= scenario.maxValue * 0.8) {
      return '💰 Excellent! Building strong financial security';
    } else if (value >= scenario.maxValue * 0.5) {
      return '🌱 Great progress on your savings journey';
    }
    return '✨ Every small saving makes a difference';
  };

  // Handle slider interaction
  const handleSliderChange = useCallback((clientX: number) => {
    if (!sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const percentage = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const newValue = Math.round(
      (scenario.minValue + percentage * (scenario.maxValue - scenario.minValue)) / scenario.step
    ) * scenario.step;

    setValue(Math.max(scenario.minValue, Math.min(scenario.maxValue, newValue)));
  }, [scenario]);

  const handleMouseDown = (e: React.MouseEvent) => {
    handleSliderChange(e.clientX);

    const handleMouseMove = (e: MouseEvent) => handleSliderChange(e.clientX);
    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    handleSliderChange(e.touches[0].clientX);

    const handleTouchMove = (e: TouchEvent) => handleSliderChange(e.touches[0].clientX);
    const handleTouchEnd = () => {
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };

    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('touchend', handleTouchEnd);
  };

  const iconCount = getIconCount();

  return (
    <div className={`
      relative overflow-hidden rounded-3xl
      bg-gradient-to-br from-white to-gray-50
      border border-gray-200/80
      shadow-xl shadow-gray-200/50
      p-8 ${className}
    `}>
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100/50 to-purple-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      {/* Header */}
      <div className="relative z-10 text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 text-sm font-medium mb-4"
        >
          <TrendingUp className="w-4 h-4" />
          <span>Interactive Scenario</span>
        </motion.div>

        <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
          {title}
        </h3>
        <p className="text-gray-500 text-sm">
          Adjust the slider to see how your savings grow
        </p>
      </div>

      {/* Current value display */}
      <motion.div
        className="relative z-10 text-center mb-8"
        layout
      >
        <div className="inline-flex items-center gap-1 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25">
          <IndianRupee className="w-5 h-5" />
          <motion.span
            key={value}
            initial={prefersReducedMotion ? false : { scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-2xl font-bold"
          >
            {value.toLocaleString()}
          </motion.span>
          <span className="text-blue-200 text-sm ml-1">/ month</span>
        </div>
      </motion.div>

      {/* Custom slider */}
      <div className="relative z-10 mb-8">
        {/* Labels */}
        <div className="flex justify-between text-sm text-gray-500 mb-3 px-1">
          <span>{scenario.unit}{scenario.minValue}</span>
          <span className="font-semibold text-blue-600">
            {scenario.unit}{value.toLocaleString()}
          </span>
          <span>{scenario.unit}{scenario.maxValue}</span>
        </div>

        {/* Slider track - Enhanced touch targets */}
        <div
          ref={sliderRef}
          className="relative h-5 bg-gray-200 rounded-full cursor-pointer overflow-hidden focus-ring"
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          role="slider"
          aria-valuemin={scenario.minValue}
          aria-valuemax={scenario.maxValue}
          aria-valuenow={value}
          aria-label={`${title}. Current value: ${value}. Use arrow keys to adjust.`}
          aria-describedby="scenario-outcome"
          tabIndex={0}
          onKeyDown={(e) => {
            e.preventDefault();
            if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
              setValue(Math.min(scenario.maxValue, value + scenario.step));
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
              setValue(Math.max(scenario.minValue, value - scenario.step));
            } else if (e.key === 'Home') {
              setValue(scenario.minValue);
            } else if (e.key === 'End') {
              setValue(scenario.maxValue);
            }
          }}
        >
          {/* Filled track with gradient */}
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Shimmer effect */}
            {!prefersReducedMotion && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
              />
            )}
          </motion.div>

          {/* Thumb */}
          <motion.div
            className="absolute top-1/2 w-8 h-8 rounded-full bg-white shadow-lg border-4 border-blue-500 cursor-grab active:cursor-grabbing"
            style={{ left: `calc(${progress}% - 16px)`, y: '-50%' }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Inner glow */}
            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500" />
          </motion.div>
        </div>

        {/* Step indicators */}
        <div className="flex justify-between mt-2 px-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${progress >= i * 25 ? 'bg-blue-500' : 'bg-gray-300'
                }`}
            />
          ))}
        </div>
      </div>

      {/* Visual outcome section */}
      <div className="relative z-10 bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100">
        {/* Outcome message */}
        <motion.p
          id="scenario-outcome"
          key={getOutcomeText()}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-gray-700 font-semibold mb-6 text-base sm:text-lg leading-relaxed"
          role="status"
          aria-live="polite"
        >
          {getOutcomeText()}
        </motion.p>

        {/* Visual icons */}
        <div className="flex justify-center gap-3 flex-wrap">
          <AnimatePresence mode="popLayout">
            {Array.from({ length: iconCount }).map((_, i) => (
              <OutcomeIcon
                key={`${scenario.visualOutcome}-${i}`}
                type={scenario.visualOutcome as 'house' | 'education' | 'piggybank'}
                index={i}
                total={iconCount}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Disclaimer */}
      <p className="relative z-10 text-xs text-gray-400 text-center mt-6">
        This is for educational purposes only. Regular savings help achieve your goals over time.
      </p>
    </div>
  );
};

export default ScenarioSlider;
