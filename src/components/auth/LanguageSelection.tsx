import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, BookOpen, MessageCircle, Languages, GraduationCap, Sparkles, Heart, Users, ArrowRight } from 'lucide-react';
import type { Language } from '@/types';
import { useApp } from '@/context/AppContext';

/**
 * Premium Language Selection Component
 * Features:
 * - Animated floating blobs background
 * - Glassmorphism cards with hover effects
 * - Smooth entrance animations
 * - Animated statistics counters
 * - Parallax-like scroll effects
 */

interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
}

const languages: LanguageOption[] = [
  {
    code: 'assamese',
    name: 'Assamese',
    nativeName: 'অসমীয়া',
    icon: <MessageCircle className="w-8 h-8" />,
    color: 'from-rose-500 to-pink-600',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #ec4899 100%)'
  },
  {
    code: 'bengali',
    name: 'Bengali',
    nativeName: 'বাংলা',
    icon: <BookOpen className="w-8 h-8" />,
    color: 'from-amber-500 to-orange-600',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)'
  },
  {
    code: 'hindi',
    name: 'Hindi',
    nativeName: 'हिंदी',
    icon: <Languages className="w-8 h-8" />,
    color: 'from-emerald-500 to-teal-600',
    gradient: 'linear-gradient(135deg, #10b981 0%, #0d9488 100%)'
  },
  {
    code: 'english',
    name: 'English',
    nativeName: 'English',
    icon: <Globe className="w-8 h-8" />,
    color: 'from-blue-500 to-indigo-600',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #4f46e5 100%)'
  }
];

// Animated counter hook
const useCounter = (end: number, duration: number = 2000, start: number = 0) => {
  const [count, setCount] = useState(start);
  const countRef = useRef<number>(start);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      countRef.current = Math.floor(start + (end - start) * easeOutQuart);
      setCount(countRef.current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, start]);

  return count;
};

// Stats display component
const StatCounter: React.FC<{ value: number; label: string; suffix?: string; delay?: number }> = ({
  value, label, suffix = '', delay = 0
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const count = useCounter(isVisible ? value : 0, 2500);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay / 1000, duration: 0.6 }}
      className="text-center"
    >
      <div className="text-3xl md:text-4xl font-bold text-white mb-1">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-blue-200 text-sm">{label}</div>
    </motion.div>
  );
};

export const LanguageSelection: React.FC = () => {
  const { language, setLanguage, setCurrentStep } = useApp();
  const [hoveredLang, setHoveredLang] = useState<Language | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSelect = (lang: Language) => {
    setLanguage(lang);
    setIsLoading(true);

    // Smooth transition to next step
    setTimeout(() => {
      setCurrentStep('onboarding');
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="blob-bg">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      {/* Hero Section with Gradient */}
      <div className="relative">
        {/* Premium Hero */}
        <section className="hero-gradient min-h-[60vh] flex flex-col items-center justify-center px-4 py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Animated Logo */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 20,
                delay: 0.2
              }}
              className="relative inline-block mb-8"
            >
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-3xl bg-white/20 backdrop-blur-xl flex items-center justify-center shadow-2xl border border-white/30">
                <GraduationCap className="w-12 h-12 md:w-14 md:h-14 text-white" />
              </div>
              {/* Animated rings */}
              <motion.div
                className="absolute inset-0 rounded-3xl border-2 border-white/30"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-0 rounded-3xl border-2 border-white/20"
                animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight"
            >
              Empowering Lives Through
              <span className="block mt-2 bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Financial Literacy
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto"
            >
              Join thousands of women building financial independence and securing their families' futures
            </motion.p>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="grid grid-cols-3 gap-6 md:gap-12 mt-12 p-6 glass-card rounded-2xl max-w-2xl mx-auto"
              style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
            >
              <StatCounter value={15234} label="Women Trained" suffix="+" delay={1000} />
              <StatCounter value={1247} label="SHGs Active" delay={1200} />
              <StatCounter value={89} label="Districts Reached" suffix="%" delay={1400} />
            </motion.div>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            className="absolute top-20 left-10 w-20 h-20 rounded-full bg-gradient-to-r from-yellow-400/30 to-orange-400/30 blur-xl"
            animate={{
              y: [0, -20, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-32 h-32 rounded-full bg-gradient-to-r from-cyan-400/20 to-blue-400/20 blur-xl"
            animate={{
              y: [0, 20, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          />
        </section>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 85C1248 80 1344 70 1392 65L1440 60V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
              fill="hsl(220, 20%, 97%)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
          </svg>
        </div>
      </div>

      {/* Language Selection Section */}
      <section className="relative bg-background py-16 px-4 z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Start Your Journey</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Choose Your Language
            </h2>
            <p className="text-gray-600 text-lg">
              আপোনাৰ ভাষা বাছনি কৰক • अपनी भाषा चुनें
            </p>
          </motion.div>

          {/* Language Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {languages.map((lang, index) => (
              <motion.button
                key={lang.code}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 1.3 + index * 0.1,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1]
                }}
                onClick={() => handleSelect(lang.code)}
                onMouseEnter={() => setHoveredLang(lang.code)}
                onMouseLeave={() => setHoveredLang(null)}
                className={`
                  relative group p-8 rounded-2xl transition-all duration-500
                  ${language === lang.code
                    ? 'ring-4 ring-blue-400 ring-offset-4'
                    : ''
                  }
                `}
                style={{
                  background: hoveredLang === lang.code || language === lang.code
                    ? lang.gradient
                    : 'white',
                  boxShadow: hoveredLang === lang.code || language === lang.code
                    ? '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                    : '0 4px 20px rgba(0, 0, 0, 0.08)',
                }}
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
                disabled={isLoading}
              >
                {/* Icon */}
                <div className={`
                  w-16 h-16 rounded-xl flex items-center justify-center mb-4 transition-all duration-300
                  ${hoveredLang === lang.code || language === lang.code
                    ? 'bg-white/20 text-white'
                    : `bg-gradient-to-br ${lang.color} text-white`
                  }
                `}>
                  {lang.icon}
                </div>

                {/* Text */}
                <h3 className={`
                  text-2xl font-bold mb-1 transition-colors duration-300
                  ${hoveredLang === lang.code || language === lang.code
                    ? 'text-white'
                    : 'text-gray-800'
                  }
                `}>
                  {lang.nativeName}
                </h3>
                <p className={`
                  text-sm transition-colors duration-300
                  ${hoveredLang === lang.code || language === lang.code
                    ? 'text-white/80'
                    : 'text-gray-500'
                  }
                `}>
                  {lang.name}
                </p>

                {/* Arrow indicator */}
                <motion.div
                  className={`
                    absolute right-6 top-1/2 -translate-y-1/2 transition-all duration-300
                    ${hoveredLang === lang.code || language === lang.code
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-4'
                    }
                  `}
                >
                  <ArrowRight className={`
                    w-6 h-6
                    ${hoveredLang === lang.code || language === lang.code
                      ? 'text-white'
                      : 'text-gray-400'
                    }
                  `} />
                </motion.div>

                {/* Selected indicator */}
                {language === lang.code && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-4 right-4 w-6 h-6 rounded-full bg-white flex items-center justify-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1 }}
                      className={`w-4 h-4 rounded-full bg-gradient-to-br ${lang.color}`}
                    />
                  </motion.div>
                )}

                {/* Loading overlay */}
                <AnimatePresence>
                  {isLoading && language === lang.code && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 rounded-2xl bg-white/80 flex items-center justify-center"
                    >
                      <motion.div
                        className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            ))}
          </motion.div>

          {/* Impact Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="inline-flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <p className="text-emerald-800 font-medium">
                Every learner matters • हर शिक्षार्थी महत्वपूर्ण है
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative bg-gradient-to-b from-background to-white py-16 px-4 z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <BookOpen className="w-8 h-8" />,
                title: 'Learn at Your Pace',
                description: 'Simple, interactive lessons designed for everyone',
                color: 'from-blue-500 to-indigo-600'
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Community Support',
                description: 'Join SHG groups and learn together with peers',
                color: 'from-emerald-500 to-teal-600'
              },
              {
                icon: <Sparkles className="w-8 h-8" />,
                title: 'Build Your Future',
                description: 'Practical skills for financial independence',
                color: 'from-amber-500 to-orange-600'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="premium-card p-8 text-center"
              >
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-6 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer Disclaimer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="relative bg-gradient-to-r from-blue-600 to-indigo-600 py-4 px-4 z-10"
      >
        <p className="text-center text-white/90 text-sm">
          This platform is for financial education and skill awareness only.
          No investment advice or transactions are facilitated.
        </p>
      </motion.footer>
    </div>
  );
};
