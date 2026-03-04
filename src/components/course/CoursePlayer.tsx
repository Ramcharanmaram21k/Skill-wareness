/**
 * Premium CoursePlayer Component
 * ==============================
 * Complete visual overhaul with:
 * - Gradient header matching course theme
 * - Glassmorphism content cards
 * - Animated progress with glow
 * - Visual module path with connections
 * - Floating pill-style navigation
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Check, Menu, X, PlayCircle, BookOpen,
  Sparkles, Clock, ChevronRight, Award, Lock
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getTranslation, scenarios } from '@/data/courses';
// import { AudioButton } from '@/components/ui/AudioButton'; // REMOVED: Moving to Video-first only
import { ScenarioSlider } from '@/components/ui/ScenarioSlider';
import { DisclaimerBanner } from '@/components/ui/DisclaimerBanner';
import { CelebrationModal, SkipNavigation, OfflineIndicator, KeyboardShortcuts } from '@/components/common';
import { BookmarkButton } from '@/components/course/BookmarkButton';
import { KnowledgeCheck } from '@/components/course/KnowledgeCheck';
import { VideoPlayer } from '@/components/course/VideoPlayer';
import { SimpleQuiz } from '@/components/course/SimpleQuiz';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Module, Language } from '@/types';

// Quiz questions for "Understanding Money" module
const quizQuestions = [
  {
    question: "Why is it safer to keep money in a bank instead of at home?",
    options: ["It grows with interest and is safe from theft", "It is harder to spend", "The bank needs money"],
    correct: 0,
    explanation: "Banks keep your money safe from theft and fire, and they pay you interest!"
  },
  {
    question: "Which of these is a 'Need' (Essential)?",
    options: ["New Sari for a party", "Rice and Vegetables for the family", "Gold Earrings"],
    correct: 1,
    explanation: "Needs are things we cannot live without, like food and medicine."
  },
  {
    question: "What happens if you save a small amount regularly?",
    options: ["You lose money", "It becomes a large amount over time", "Nothing happens"],
    correct: 1,
    explanation: "Small savings add up! This is the power of consistency."
  }
];

// Module card in sidebar
const ModuleCard: React.FC<{
  module: Module;
  index: number;
  isActive: boolean;
  isCompleted: boolean;
  isLocked: boolean;
  language: Language;
  onClick: () => void;
}> = ({ module, index, isActive, isCompleted, isLocked, language, onClick }) => {
  const modTitle = module.titleTranslations[language] || module.title;

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      disabled={isLocked}
      className={`
        w-full text-left p-4 rounded-2xl flex items-center gap-4 transition-all duration-300
        ${isActive
          ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/25'
          : isCompleted
            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
            : isLocked
              ? 'bg-gray-50 text-gray-400 cursor-not-allowed'
              : 'bg-white hover:bg-gray-50 border border-gray-200 text-gray-700'
        }
      `}
    >
      {/* Number/Status indicator */}
      <div className={`
        w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-bold
        ${isActive
          ? 'bg-white/20 text-white'
          : isCompleted
            ? 'bg-emerald-500 text-white'
            : isLocked
              ? 'bg-gray-200 text-gray-400'
              : 'bg-gray-100 text-gray-600'
        }
      `}>
        {isCompleted ? (
          <Check className="w-5 h-5" />
        ) : isLocked ? (
          <Lock className="w-4 h-4" />
        ) : (
          <span>{index + 1}</span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold line-clamp-1 ${isActive ? 'text-white' : ''}`}>
          {modTitle}
        </p>
        <p className={`text-xs mt-0.5 ${isActive ? 'text-white/70' : 'text-gray-500'}`}>
          {module.duration} {getTranslation('minutes', language)}
        </p>
      </div>

      {/* Arrow for active */}
      {isActive && (
        <ChevronRight className="w-5 h-5 text-white/70" />
      )}
    </motion.button>
  );
};

export const CoursePlayer: React.FC = () => {
  const {
    language,
    currentCourse,
    currentModuleIndex,
    setCurrentModuleIndex,
    setCurrentStep,
    updateCourseProgress,
    user,
  } = useApp();

  const [showSidebar, setShowSidebar] = useState(false);
  const [showScenario, setShowScenario] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationType, setCelebrationType] = useState<'module' | 'course'>('module');
  const prefersReducedMotion = useReducedMotion();

  // FIX 1: Scroll to top on component mount and when module changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentModuleIndex, currentCourse?.id]);

  if (!currentCourse) return null;

  const currentModule = currentCourse.modules[currentModuleIndex];
  const title = currentCourse.titleTranslations[language] || currentCourse.title;
  const moduleTitle = currentModule.titleTranslations[language] || currentModule.title;

  const progress = Math.round(((currentModuleIndex + 1) / currentCourse.modules.length) * 100);
  const isLastModule = currentModuleIndex === currentCourse.modules.length - 1;

  // Course color themes
  const courseThemes = {
    default: {
      gradient: 'from-blue-600 via-indigo-600 to-purple-600',
      accent: 'blue',
      glow: 'shadow-blue-500/25',
    },
    finance: {
      gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
      accent: 'emerald',
      glow: 'shadow-emerald-500/25',
    },
    risk: {
      gradient: 'from-amber-600 via-orange-600 to-red-600',
      accent: 'amber',
      glow: 'shadow-amber-500/25',
    },
  };

  const theme = courseThemes.default;

  const handleNext = () => {
    updateCourseProgress(currentCourse.id, currentModule.id);

    if (isLastModule) {
      // Course completed!
      setCelebrationType('course');
      setShowCelebration(true);
    } else {
      // Module completed
      setCelebrationType('module');
      setShowCelebration(true);
      setCurrentModuleIndex(currentModuleIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentModuleIndex > 0) {
      setCurrentModuleIndex(currentModuleIndex - 1);
    }
  };

  const handleCelebrationClose = () => {
    setShowCelebration(false);
    if (celebrationType === 'course') {
      setCurrentStep('dashboard');
    }
  };

  return (
    <>
      <SkipNavigation mainContentId="course-content" />
      <OfflineIndicator />
      <KeyboardShortcuts />

      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Premium Header - Enhanced */}
        <header className={`
          bg-gradient-to-r ${theme.gradient} 
          relative overflow-hidden sticky top-0 z-30 shadow-xl
        `}>
          {/* Background decoration - Improved */}
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-1/2 -left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }} />
          </div>

          {/* Main header content */}
          <div className="relative z-10 px-4 py-3 sm:py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              {/* Back button and title - Enhanced */}
              <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                <motion.button
                  whileHover={{ scale: 1.05, x: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentStep('dashboard')}
                  className="p-2.5 sm:p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-200 backdrop-blur-sm min-w-[44px] min-h-[44px] flex items-center justify-center ring-1 ring-white/20 hover:ring-white/40 focus-ring"
                  aria-label="Back to dashboard"
                  type="button"
                >
                  <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white drop-shadow" aria-hidden="true" />
                </motion.button>

                <div className="min-w-0 flex-1">
                  <h1 className="font-black text-white text-base sm:text-lg md:text-xl line-clamp-1 drop-shadow-sm">
                    {title}
                  </h1>
                  <p className="text-white/80 text-xs sm:text-sm font-semibold flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-white/60" aria-hidden="true" />
                    Module {currentModuleIndex + 1} of {currentCourse.modules.length}
                  </p>
                </div>
              </div>

              {/* Menu button (mobile) */}
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className="p-2.5 bg-white/10 hover:bg-white/20 rounded-xl transition-colors lg:hidden"
                aria-label="Menu"
              >
                <Menu className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Animated progress bar - Enhanced */}
          <div className="relative h-2 bg-white/20 overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-white to-blue-100 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Course progress: ${progress}%`}
            >
              {/* Glow effect */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full blur-md opacity-60 animate-pulse" aria-hidden="true" />
              
              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              />
            </motion.div>
          </div>
        </header>

        {/* Important Notice Ticker - Moved from bottom to top */}
        <DisclaimerBanner variant="ticker" />

        <div className="flex-1 flex relative">
          {/* Sidebar - Module List */}
          <AnimatePresence>
            {showSidebar && (
              <>
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowSidebar(false)}
                  className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                />

                {/* Sidebar panel */}
                <motion.aside
                  initial={{ x: -320, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -320, opacity: 0 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  className="fixed inset-y-0 left-0 w-80 bg-white shadow-2xl z-50 lg:static lg:shadow-none lg:w-72"
                >
                  {/* Sidebar header */}
                  <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-gray-50 to-white">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${theme.gradient} flex items-center justify-center`}>
                        <BookOpen className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <span className="font-bold text-gray-800">Modules</span>
                        <p className="text-xs text-gray-500">{currentCourse.modules.length} total</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowSidebar(false)}
                      className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
                      aria-label="Close sidebar"
                    >
                      <X className="w-5 h-5 text-gray-500" />
                    </button>
                  </div>

                  {/* Module list */}
                  <div className="p-4 space-y-2 overflow-y-auto max-h-[calc(100vh-80px)]">
                    {currentCourse.modules.map((module, index) => (
                      <ModuleCard
                        key={module.id}
                        module={module}
                        index={index}
                        isActive={index === currentModuleIndex}
                        isCompleted={module.isCompleted}
                        isLocked={index > currentModuleIndex + 1 && !module.isCompleted}
                        language={language}
                        onClick={() => {
                          setCurrentModuleIndex(index);
                          setShowSidebar(false);
                        }}
                      />
                    ))}
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>

          {/* Desktop Sidebar (always visible on large screens) */}
          <aside className="hidden lg:block w-72 border-r border-gray-200 bg-white flex-shrink-0">
            <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${theme.gradient} flex items-center justify-center`}>
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="font-bold text-gray-800">Modules</span>
                  <p className="text-xs text-gray-500">{currentCourse.modules.length} total</p>
                </div>
              </div>
            </div>
            <div className="p-4 space-y-2 overflow-y-auto max-h-[calc(100vh-180px)]">
              {currentCourse.modules.map((module, index) => (
                <ModuleCard
                  key={module.id}
                  module={module}
                  index={index}
                  isActive={index === currentModuleIndex}
                  isCompleted={module.isCompleted}
                  isLocked={index > currentModuleIndex + 1 && !module.isCompleted}
                  language={language}
                  onClick={() => setCurrentModuleIndex(index)}
                />
              ))}
            </div>
          </aside>

          {/* Main Content */}
          <main
            id="course-content"
            className="flex-1 overflow-y-auto pb-40"
            role="main"
          >
            <motion.div
              key={currentModule.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8"
            >
              {/* Module header card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className={`
                  relative overflow-hidden rounded-3xl p-6 md:p-8 mb-8
                  bg-gradient-to-br ${theme.gradient} text-white
                  shadow-xl ${theme.glow}
                `}
              >
                {/* Background decoration */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute -top-1/2 -right-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                </div>

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-sm font-medium mb-4">
                    <Sparkles className="w-4 h-4" />
                    <span>Module {currentModuleIndex + 1}</span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold mb-3">
                    {moduleTitle}
                  </h2>

                  <div className="flex items-center gap-4 text-white/80">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {currentModule.duration} {getTranslation('minutes', language)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4" />
                      {currentModule.content.length || 1} lessons
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Video Player - Only for "Understanding Money" module */}
              {currentModule.id === 'what-is-money' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="mb-6"
                >
                  <VideoPlayer
                    src="/videos/VIDEO1.mp4"
                    title="Understanding Money Basics"
                  />
                </motion.div>
              )}

              {/* Content blocks */}
              <div className="space-y-6">
                {currentModule.content.length > 0 ? (
                  currentModule.content.map((block, blockIndex) => (
                    <motion.div
                      key={block.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + blockIndex * 0.1 }}
                      className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100/50 border border-gray-100"
                    >
                      {block.type === 'text' && (
                        <>
                          <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                            {block.content}
                          </p>
                          {/* REMOVED: Audio Player - Moving to Video-first only */}
                          <div className="flex items-center gap-3 flex-wrap">
                            <BookmarkButton
                              contentId={`${currentModule.id}-${block.id}`}
                              compact
                            />
                          </div>
                        </>
                      )}
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-2xl p-6 md:p-8 shadow-lg shadow-gray-100/50 border border-gray-100"
                  >
                    <p className="text-gray-700 leading-relaxed text-lg">
                      Welcome to this module! In this lesson, you will learn important concepts
                      about managing your finances wisely. Remember, financial education is the
                      first step towards financial independence.
                    </p>
                    {/* REMOVED: Audio Player - Moving to Video-first only */}
                  </motion.div>
                )}

                {/* Interactive Scenario */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <motion.button
                    onClick={() => setShowScenario(!showScenario)}
                    className={`
                      w-full p-5 rounded-2xl flex items-center justify-center gap-3
                      transition-all duration-300
                      ${showScenario
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25'
                        : 'bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-dashed border-emerald-300 text-emerald-700 hover:border-emerald-400 hover:bg-emerald-50'
                      }
                    `}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <PlayCircle className="w-6 h-6" />
                    <span className="font-semibold">
                      {showScenario ? 'Hide Scenario' : 'Try Interactive Scenario'}
                    </span>
                  </motion.button>

                  <AnimatePresence>
                    {showScenario && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ScenarioSlider scenario={scenarios[0]} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Quiz - Only for "Understanding Money" module */}
                {currentModule.id === 'what-is-money' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <SimpleQuiz
                      questions={quizQuestions}
                      title="Test Your Knowledge"
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>
          </main>
        </div>

        {/* Floating Navigation Footer */}
        <footer className="fixed bottom-0 left-0 right-0 z-20">
          {/* Navigation - Enhanced touch targets and feedback */}
          <div className="bg-white/98 backdrop-blur-xl border-t border-gray-200/50 px-4 py-3 sm:py-4 shadow-2xl shadow-gray-900/5">
            <div className="max-w-3xl mx-auto flex items-center justify-between gap-3 sm:gap-4">
              <motion.button
                whileHover={{ scale: 1.02, x: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePrevious}
                disabled={currentModuleIndex === 0}
                className="flex items-center gap-2 px-4 sm:px-5 py-3 text-gray-700 hover:bg-gray-100 
                           rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200
                           min-w-[80px] sm:min-w-[120px] min-h-[48px] font-semibold focus-ring"
                type="button"
                aria-label="Go to previous module"
              >
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                <span className="hidden sm:inline">Previous</span>
                <span className="sm:hidden text-sm">Prev</span>
              </motion.button>

              {/* Progress indicator - Improved */}
              <div className="flex items-center gap-1.5 sm:gap-2" role="status" aria-label={`Module ${currentModuleIndex + 1} of ${currentCourse.modules.length}`}>
                {currentCourse.modules.map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className={`
                      rounded-full transition-all duration-300
                      ${i === currentModuleIndex
                        ? 'w-8 h-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 shadow-md'
                        : i < currentModuleIndex
                          ? 'w-2.5 h-2.5 bg-emerald-500 shadow-sm'
                          : 'w-2.5 h-2.5 bg-gray-300'
                      }
                    `}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02, x: 2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNext}
                className={`
                  flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl font-black
                  transition-all duration-300 shadow-lg hover:shadow-xl
                  min-w-[100px] sm:min-w-[140px] min-h-[48px] focus-ring text-sm sm:text-base
                  ${isLastModule
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald-500/30 hover:shadow-emerald-500/40'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/30 hover:shadow-blue-500/40'
                  }
                `}
                type="button"
                aria-label={isLastModule ? 'Complete course' : 'Go to next module'}
              >
                {isLastModule ? (
                  <>
                    <Award className="w-5 h-5" aria-hidden="true" />
                    <span>Complete</span>
                  </>
                ) : (
                  <>
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </footer>
      </div>

      {/* Celebration Modal */}
      <CelebrationModal
        isOpen={showCelebration}
        onClose={handleCelebrationClose}
        type={celebrationType}
        title={celebrationType === 'course'
          ? '🎉 Course Completed!'
          : '✨ Module Complete!'
        }
        description={celebrationType === 'course'
          ? `Congratulations! You've completed "${title}" and gained valuable financial knowledge.`
          : `Great job! You've finished "${moduleTitle}". Keep up the excellent work!`
        }
        userName={user?.name}
        points={celebrationType === 'course' ? 100 : 20}
      />
    </>
  );
};

export default CoursePlayer;
