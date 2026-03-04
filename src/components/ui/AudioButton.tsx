/**
 * Premium AudioButton Component
 * =============================
 * Beautiful audio button with waveform visualization,
 * language indicator, and enhanced playback states.
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Loader2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getTranslation } from '@/data/courses';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface AudioButtonProps {
  /** Text to speak */
  text: string;
  /** Additional class names */
  className?: string;
  /** Compact mode */
  compact?: boolean;
}

// Language flags for visual indicator
const languageFlags: Record<string, { emoji: string; name: string }> = {
  english: { emoji: '🇬🇧', name: 'EN' },
  hindi: { emoji: '🇮🇳', name: 'HI' },
  assamese: { emoji: '🇮🇳', name: 'AS' },
  bengali: { emoji: '🇮🇳', name: 'BN' },
};

// Language code mapping for Web Speech API
const langMap: Record<string, string> = {
  english: 'en-IN',
  hindi: 'hi-IN',
  assamese: 'as-IN',
  bengali: 'bn-IN',
};

// Waveform bar component
const WaveformBar: React.FC<{
  index: number;
  isPlaying: boolean;
  prefersReducedMotion: boolean;
}> = ({ index, isPlaying, prefersReducedMotion }) => {
  // Use deterministic values based on index to avoid impure Math.random() during render
  const baseHeight = 8 + ((index * 2.73) % 8);
  const duration = 0.4 + ((index * 0.037) % 0.2);

  return (
    <motion.div
      className="w-1 rounded-full bg-current"
      style={{ height: `${baseHeight}px` }}
      animate={
        isPlaying && !prefersReducedMotion
          ? {
            height: [`${baseHeight}px`, `${baseHeight + 12}px`, `${baseHeight}px`],
          }
          : { height: `${baseHeight}px` }
      }
      transition={{
        duration,
        repeat: isPlaying ? Infinity : 0,
        delay: index * 0.05,
      }}
    />
  );
};

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  className = '',
  compact = false,
}) => {
  const { language } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (isPlaying) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isPlaying]);

  const handlePlay = useCallback(() => {
    if (!('speechSynthesis' in window)) {
      setError(true);
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    setIsLoading(true);
    setError(false);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langMap[language] || 'en-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onstart = () => {
      setIsLoading(false);
      setIsPlaying(true);
    };

    utterance.onend = () => {
      setIsPlaying(false);
    };

    utterance.onerror = () => {
      setIsLoading(false);
      setIsPlaying(false);
      setError(true);
    };

    utteranceRef.current = utterance;

    // Small delay to show loading state
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 100);
  }, [text, language, isPlaying]);

  const langInfo = languageFlags[language] || languageFlags.english;

  return (
    <motion.button
      onClick={handlePlay}
      disabled={error}
      className={`
        relative overflow-hidden group
        flex items-center gap-3 px-5 py-3.5
        bg-gradient-to-r from-blue-50 to-indigo-50
        hover:from-blue-100 hover:to-indigo-100
        border-2 border-blue-200/50 hover:border-blue-300
        rounded-xl transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        min-h-[56px] focus-ring shadow-sm hover:shadow-md
        ${compact ? 'px-3 py-2 min-h-[48px]' : ''}
        ${className}
      `}
      whileHover={{ scale: 1.01, y: -1 }}
      whileTap={{ scale: 0.99 }}
      type="button"
      aria-label={isPlaying ? `Pause audio in ${langInfo.name}` : `Play audio in ${langInfo.name}`}
      aria-pressed={isPlaying}
      aria-live="polite"
      aria-atomic="true"
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-indigo-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Play/Pause button */}
      <div className="relative">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Loader2 className="w-5 h-5 text-white" />
              </motion.div>
            </motion.div>
          ) : isPlaying ? (
            <motion.div
              key="playing"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25"
            >
              <Pause className="w-5 h-5 text-white" />
              {/* Pulse ring */}
              <motion.div
                className="absolute inset-0 rounded-xl border-2 border-blue-400"
                animate={{ scale: [1, 1.3, 1.3], opacity: [0.6, 0, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="paused"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:shadow-xl transition-shadow"
            >
              <Play className="w-5 h-5 text-white ml-0.5" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Waveform visualization */}
      <div className="flex items-center gap-0.5 h-6 text-blue-500">
        {Array.from({ length: compact ? 5 : 8 }).map((_, i) => (
          <WaveformBar
            key={i}
            index={i}
            isPlaying={isPlaying}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
      </div>

      {/* Label and language indicator */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-blue-700">
          {isPlaying
            ? getTranslation('listening', language) || 'Playing...'
            : getTranslation('listen', language)
          }
        </span>

        {/* Language badge */}
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 text-blue-600 text-xs font-medium">
          <span>{langInfo.emoji}</span>
          <span>{langInfo.name}</span>
        </div>
      </div>

      {/* Volume icon indicator */}
      <div className="ml-auto text-blue-400">
        {error ? (
          <VolumeX className="w-4 h-4" />
        ) : (
          <Volume2 className="w-4 h-4" />
        )}
      </div>
    </motion.button>
  );
};

export default AudioButton;
