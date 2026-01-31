import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getTranslation } from '@/data/courses';

interface AudioButtonProps {
  text: string;
  className?: string;
}

export const AudioButton: React.FC<AudioButtonProps> = ({ text, className = '' }) => {
  const { language } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    // In a real app, this would use the Web Speech API or a backend TTS service
    if ('speechSynthesis' in window) {
      if (isPlaying) {
        window.speechSynthesis.cancel();
        setIsPlaying(false);
      } else {
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Map language codes
        const langMap: Record<string, string> = {
          english: 'en-IN',
          hindi: 'hi-IN',
          assamese: 'as-IN',
          bengali: 'bn-IN'
        };
        
        utterance.lang = langMap[language] || 'en-IN';
        utterance.rate = 0.9;
        utterance.pitch = 1;
        
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => setIsPlaying(false);
        
        window.speechSynthesis.speak(utterance);
        setIsPlaying(true);
      }
    }
  };

  return (
    <motion.button
      onClick={handlePlay}
      className={`flex items-center gap-2 px-4 py-3 bg-blue-50 hover:bg-blue-100 
                  text-blue-700 rounded-lg transition-colors ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <AnimatePresence mode="wait">
        {isPlaying ? (
          <motion.div
            key="playing"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="relative"
          >
            <Pause className="w-5 h-5" />
            <motion.div
              className="absolute inset-0 bg-blue-400 rounded-full opacity-30"
              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="paused"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            <Play className="w-5 h-5" />
          </motion.div>
        )}
      </AnimatePresence>
      <Volume2 className="w-4 h-4" />
      <span className="text-sm font-medium">
        {getTranslation('listen', language)}
      </span>
    </motion.button>
  );
};
