/**
 * Premium Student Dashboard
 * =========================
 * Motivation-first layout with:
 * - Personalized greeting with motivational quotes
 * - Today's Focus - single recommended next action
 * - Progress hero with circular progress
 * - Streak counter with fire animation
 * - Course cards with hover effects
 * - Milestone timeline
 * - Scroll-triggered animations
 */

import React, { useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  BookOpen, Award, TrendingUp, User, Sparkles, Target,
  Clock, Star, ChevronRight, Play, Heart,
  GraduationCap, ArrowRight, Check
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getTranslation, courses, milestones } from '@/data/courses';
import { CircularProgress } from '@/components/ui/CircularProgress';
import { LinearProgress } from '@/components/ui/LinearProgress';
import { MilestoneTimeline } from '@/components/ui/MilestoneTimeline';
import { DisclaimerBanner } from '@/components/ui/DisclaimerBanner';
import {
  AnimatedBackground,
  DashboardHeader,
  StatCard,
  SectionHeader,
  SkipNavigation,
  ContinueLearningBanner,
  StreakCounter,
  CelebrationModal,
  QuickActionsFAB,
  OfflineIndicator,
  EmptyState,
  KeyboardShortcuts,
  SectionDivider
} from '@/components/common';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import type { Course } from '@/types';

// Motivational quotes for personalized greeting
const motivationalQuotes = [
  { text: "Every expert was once a beginner. Keep learning!", emoji: "🌟" },
  { text: "Financial knowledge is the foundation of a secure future.", emoji: "💪" },
  { text: "Small steps lead to big changes. You're doing great!", emoji: "🚀" },
  { text: "Your dedication to learning inspires others.", emoji: "✨" },
  { text: "Knowledge is the best investment you can make.", emoji: "📚" },
];

// Pre-compute daily quote at module level to avoid impure Date.now() during render
const dailyQuoteIndex = Math.floor(Date.now() / 86400000) % motivationalQuotes.length;
const DAILY_QUOTE = motivationalQuotes[dailyQuoteIndex];

// Course Card Component with enhanced animations
const CourseCard: React.FC<{
  course: Course;
  progress: number;
  index: number;
  onClick: () => void;
  language: string;
  isRecommended?: boolean;
}> = ({ course, progress, index, onClick, language, isRecommended }) => {
  const { ref, isVisible } = useIntersectionObserver({
    triggerOnce: true,
    delay: index * 100
  });
  const prefersReducedMotion = useReducedMotion();

  const title = course.titleTranslations[language as keyof typeof course.titleTranslations] || course.title;
  const description = course.descriptionTranslations[language as keyof typeof course.descriptionTranslations] || course.description;

  const difficultyConfig = {
    beginner: { gradient: 'from-emerald-500 to-teal-500', label: 'Beginner', bg: 'bg-emerald-50' },
    intermediate: { gradient: 'from-amber-500 to-orange-500', label: 'Intermediate', bg: 'bg-amber-50' },
    advanced: { gradient: 'from-rose-500 to-pink-500', label: 'Advanced', bg: 'bg-rose-50' },
  };

  const config = difficultyConfig[course.difficulty];

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`group cursor-pointer relative ${isRecommended ? 'ring-2 ring-amber-400 ring-offset-4 rounded-3xl' : ''}`}
      onClick={onClick}
      role="article"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`${title} course, ${progress}% complete`}
    >
      {/* Recommended badge - Enhanced */}
      {isRecommended && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="absolute -top-3 left-4 z-20 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-black shadow-xl ring-2 ring-white flex items-center gap-1.5"
        >
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            ⭐
          </motion.span>
          <span>Recommended</span>
        </motion.div>
      )}

      {/* Glow effect for recommended */}
      {isRecommended && (
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
      )}

      <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg shadow-gray-100/50 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-300 hover:-translate-y-1">
        {/* Thumbnail - Improved on mobile */}
        <div className="relative h-48 sm:h-44 overflow-hidden bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
          {/* Completion overlay for completed courses */}
          {progress === 100 && (
            <div className="absolute inset-0 bg-emerald-500/20 backdrop-blur-sm flex items-center justify-center z-10">
              <div className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center shadow-2xl ring-4 ring-white">
                <Check className="w-10 h-10 text-white" />
              </div>
            </div>
          )}

          <div className="absolute inset-0 flex items-center justify-center">
            <motion.span
              className="text-7xl sm:text-8xl"
              whileHover={prefersReducedMotion ? {} : { scale: 1.15, rotate: [0, -8, 8, 0] }}
              transition={{ duration: 0.4 }}
              aria-label={`${course.title} thumbnail`}
            >
              {course.thumbnail}
            </motion.span>
          </div>

          {/* Progress ring for in-progress courses */}
          {progress > 0 && progress < 100 && (
            <div className="absolute top-3 left-3 w-12 h-12">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                {/* Background circle */}
                <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
                {/* Progress circle */}
                <motion.circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${progress} ${100 - progress}`}
                  initial={{ strokeDasharray: '0 100' }}
                  animate={isVisible ? { strokeDasharray: `${progress} ${100 - progress}` } : {}}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </svg>
            </div>
          )}

          {/* Progress bar at bottom */}
          {progress > 0 && (
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gray-200/30 backdrop-blur-sm">
              <motion.div
                initial={{ width: 0 }}
                animate={isVisible ? { width: `${progress}%` } : { width: 0 }}
                transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 relative overflow-hidden"
              >
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: 1 }}
                />
              </motion.div>
            </div>
          )}

          {/* Difficulty badge */}
          <div className={`absolute top-3 right-3 px-3 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r ${config.gradient} shadow-lg backdrop-blur-sm ring-1 ring-white/30`}>
            {config.label}
          </div>

          {/* Play overlay - More prominent */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              className="opacity-0 group-hover:opacity-100 transition-all duration-300"
              whileHover={{ scale: 1.1 }}
            >
              <div className="w-18 h-18 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-2xl ring-4 ring-white/50">
                <Play className="w-9 h-9 text-blue-600 ml-1" aria-hidden="true" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Content - Improved typography and spacing */}
        <div className="p-5 sm:p-6">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors leading-tight">
            {title}
          </h3>
          <p className="text-gray-600 text-sm sm:text-base mb-4 line-clamp-2 leading-relaxed">
            {description}
          </p>

          {/* Progress bar - Only show if started */}
          {progress > 0 && (
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Progress</span>
                <span className="text-sm font-black text-blue-600 tabular-nums">{progress}%</span>
              </div>
              <LinearProgress progress={progress} height={8} />
            </div>
          )}

          {/* Meta info - Better icon alignment */}
          <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600 font-medium border-t border-gray-100 pt-4 mb-4">
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-gray-400" aria-hidden="true" />
              <span>{course.modules.length} modules</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gray-400" aria-hidden="true" />
              <span>{course.totalDuration} min</span>
            </div>
          </div>

          {/* CTA Button - Enhanced design */}
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={`
              w-full py-3.5 px-4 rounded-xl font-bold text-sm sm:text-base
              flex items-center justify-center gap-2 transition-all duration-300
              shadow-md hover:shadow-lg min-h-[48px]
              ${progress > 0
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/25 hover:shadow-blue-500/40'
                : progress === 100
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald-500/25 hover:shadow-emerald-500/40'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }
            `}
            type="button"
            aria-label={progress > 0 ? 'Continue learning' : 'Start course'}
          >
            {progress === 100 ? (
              <>
                <Check className="w-5 h-5" aria-hidden="true" />
                <span>Completed</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </>
            ) : progress > 0 ? (
              <>
                <Play className="w-5 h-5" aria-hidden="true" />
                <span>Continue</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </>
            ) : (
              <>
                <Play className="w-5 h-5" aria-hidden="true" />
                <span>Start Course</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// Today's Focus Card
const TodaysFocusCard: React.FC<{
  course: Course;
  progress: number;
  onClick: () => void;
  language: string;
}> = ({ course, progress, onClick, language }) => {
  const title = course.titleTranslations[language as keyof typeof course.titleTranslations] || course.title;
  const nextModule = course.modules.find(m => !m.isCompleted) || course.modules[0];
  const moduleTitle = nextModule.titleTranslations[language as keyof typeof nextModule.titleTranslations] || nextModule.title;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.01, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-6 md:p-8 text-white cursor-pointer group"
      onClick={onClick}
      style={{ boxShadow: '0 25px 80px -12px rgba(59, 130, 246, 0.5)' }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`Continue learning: ${title}`}
    >
      {/* Background decoration - Enhanced */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-1/2 -left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }} />
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6 gap-4">
          <div className="flex-1 min-w-0">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-sm font-semibold mb-4 shadow-lg"
            >
              <Target className="w-4 h-4" aria-hidden="true" />
              <span>Today's Focus</span>
            </motion.div>
            <motion.h3 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl font-black mb-3 leading-tight"
            >
              {title}
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-blue-100 font-medium flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white/60" aria-hidden="true" />
              Next: <span className="font-semibold">{moduleTitle}</span>
            </motion.p>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            className="text-6xl md:text-7xl flex-shrink-0"
            aria-hidden="true"
          >
            {course.thumbnail}
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="flex-1">
            <div className="flex justify-between text-sm font-semibold mb-2.5">
              <span className="text-blue-100">Your Progress</span>
              <span className="text-white">{progress}%</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm ring-1 ring-white/20">
              <motion.div
                className="h-full bg-gradient-to-r from-white to-blue-100 rounded-full relative overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: 1.5 }}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 px-6 bg-white text-blue-600 font-black text-base rounded-xl flex items-center justify-center gap-3 shadow-2xl hover:shadow-white/20 transition-all duration-300 ring-2 ring-white/50"
          type="button"
        >
          <Play className="w-5 h-5" aria-hidden="true" />
          <span>Continue Learning</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export const StudentDashboard: React.FC = () => {
  const { language, user, setCurrentCourse, setCurrentStep, setCurrentModuleIndex } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
  const prefersReducedMotion = useReducedMotion();

  const [showContinueBanner, setShowContinueBanner] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);

  // Use pre-computed daily quote from module scope
  const dailyQuote = DAILY_QUOTE;

  const handleCourseClick = useCallback((course: Course) => {
    setCurrentCourse(course);
    setCurrentModuleIndex(0);
    setCurrentStep('course');
  }, [setCurrentCourse, setCurrentModuleIndex, setCurrentStep]);

  // Calculate stats
  const overallProgress = Math.round(
    courses.reduce((acc, course) => {
      const completedModules = course.modules.filter(m => m.isCompleted).length;
      return acc + (completedModules / course.modules.length);
    }, 0) / courses.length * 100
  );

  const completedCourses = courses.filter(c => c.modules.every(m => m.isCompleted)).length;
  const totalModulesCompleted = courses.reduce((acc, course) => acc + course.modules.filter(m => m.isCompleted).length, 0);

  // Find recommended course (first incomplete course with some progress, or first incomplete)
  const recommendedCourse = courses.find(c => {
    const progress = c.modules.filter(m => m.isCompleted).length / c.modules.length;
    return progress > 0 && progress < 1;
  }) || courses.find(c => !c.modules.every(m => m.isCompleted)) || courses[0];

  const recommendedProgress = Math.round(
    (recommendedCourse.modules.filter(m => m.isCompleted).length / recommendedCourse.modules.length) * 100
  );

  return (
    <>
      <SkipNavigation mainContentId="main-dashboard" />
      <OfflineIndicator />
      <KeyboardShortcuts />

      <div ref={containerRef} className="min-h-screen bg-background relative overflow-x-hidden">
        {/* Animated Background - only on hero section */}
        <AnimatedBackground variant="student" showBlobs={!prefersReducedMotion} />

        {/* Header */}
        <DashboardHeader
          icon={BookOpen}
          iconGradient="from-blue-500 to-indigo-600"
          notificationCount={2}
        />

        {/* Continue Learning Banner */}
        <ContinueLearningBanner
          show={showContinueBanner && recommendedProgress > 0}
          title={recommendedCourse.titleTranslations[language as keyof typeof recommendedCourse.titleTranslations] || recommendedCourse.title}
          progress={recommendedProgress}
          lastActive="2 hours ago"
          onResume={() => handleCourseClick(recommendedCourse)}
          onDismiss={() => setShowContinueBanner(false)}
        />

        <main id="main-dashboard" className="relative z-10 pb-bottom-nav" role="main">
          {/* Hero Section - Personalized Greeting with Parallax */}
          <motion.section
            style={prefersReducedMotion ? {} : { y: heroY }}
            className="relative py-8 sm:py-12 px-4 sm:px-6 lg:px-8"
          >
            <div className="max-w-7xl mx-auto">
              {/* Greeting */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                  className="text-4xl mb-4"
                >
                  {dailyQuote.emoji}
                </motion.div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                  {getTranslation('welcomeBack', language)}, {user?.name}!
                </h2>
                <p className="text-gray-600 text-lg max-w-xl mx-auto">
                  {dailyQuote.text}
                </p>
              </motion.div>

              {/* Stats Row - Improved mobile layout */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8">
                <StatCard
                  icon={BookOpen}
                  label="Total Courses"
                  value={courses.length}
                  gradient="from-blue-500 to-indigo-600"
                  delay={0.1}
                  trend={12} // Example trend
                />
                <StatCard
                  icon={GraduationCap}
                  label="Modules Done"
                  value={totalModulesCompleted}
                  gradient="from-emerald-500 to-teal-500"
                  delay={0.15}
                  trend={8}
                />
                <StatCard
                  icon={Clock}
                  label="Time Invested"
                  value="2.5h"
                  gradient="from-amber-500 to-orange-500"
                  delay={0.2}
                />
                <StatCard
                  icon={Award}
                  label="Badges Earned"
                  value={3}
                  gradient="from-purple-500 to-pink-500"
                  delay={0.25}
                  trend={50}
                />
              </div>

              {/* Today's Focus & Streak Row - Enhanced hierarchy with more spacing */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 mt-8">
                <div className="lg:col-span-2">
                  <TodaysFocusCard
                    course={recommendedCourse}
                    progress={recommendedProgress}
                    onClick={() => handleCourseClick(recommendedCourse)}
                    language={language}
                  />
                </div>
                <div>
                  <StreakCounter
                    streak={5}
                    bestStreak={12}
                    completedToday={false}
                    size="lg"
                    className="h-full min-h-[180px]"
                  />
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section Divider */}
          <SectionDivider variant="default" showDots />

          {/* Progress Overview */}
          <section id="progress-section" className="py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-100/50 border border-gray-100"
              >
                <div className="flex flex-col lg:flex-row items-center gap-10">
                  {/* Progress Circle */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
                    className="relative flex-shrink-0"
                  >
                    <CircularProgress progress={overallProgress} size={180} strokeWidth={10} />
                    <motion.div
                      className="absolute -top-2 -right-2"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    >
                      <Sparkles className="w-6 h-6 text-yellow-400" />
                    </motion.div>
                  </motion.div>

                  {/* Progress Details - Enhanced */}
                  <div className="flex-1 text-center lg:text-left">
                    <motion.h3 
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-3 leading-tight"
                    >
                      {getTranslation('yourProgress', language)}
                    </motion.h3>
                    <motion.p 
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 }}
                      className="text-gray-600 text-base sm:text-lg mb-6 leading-relaxed"
                    >
                      You've completed{' '}
                      <motion.span 
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, type: 'spring' }}
                        className="inline-block font-black text-2xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600"
                      >
                        {overallProgress}%
                      </motion.span>{' '}
                      of your learning journey.
                      <br />
                      <span className="font-semibold text-emerald-600">Keep going, you're doing amazing!</span> 🎉
                    </motion.p>

                    <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="flex items-center gap-3 px-5 py-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-blue-100"
                      >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
                          <Award className="w-5 h-5 text-white" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="font-black text-xl text-blue-600 tabular-nums leading-none">{completedCourses}</div>
                          <div className="text-xs text-gray-600 font-semibold mt-0.5">Completed</div>
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                        className="flex items-center gap-3 px-5 py-3 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-emerald-100"
                      >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
                          <Target className="w-5 h-5 text-white" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="font-black text-xl text-emerald-600 tabular-nums leading-none">{courses.length - completedCourses}</div>
                          <div className="text-xs text-gray-600 font-semibold mt-0.5">In Progress</div>
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.7 }}
                        className="flex items-center gap-3 px-5 py-3 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-amber-100"
                      >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md">
                          <Star className="w-5 h-5 text-white" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="font-black text-xl text-amber-600 tabular-nums leading-none">4.8</div>
                          <div className="text-xs text-gray-600 font-semibold mt-0.5">Avg Score</div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Milestone indicator */}
                    {overallProgress >= 25 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-sm font-semibold text-purple-700"
                      >
                        <Sparkles className="w-4 h-4" aria-hidden="true" />
                        <span>Next milestone at {Math.ceil(overallProgress / 25) * 25}%!</span>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Milestone Timeline */}
          <section className="py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <SectionHeader
                title={getTranslation('myLearning', language)}
                subtitle="Your achievement timeline"
                icon={TrendingUp}
                iconGradient="from-amber-500 to-orange-500"
              />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-8 bg-white rounded-3xl p-8 shadow-xl shadow-gray-100/50 border border-gray-100"
              >
                <MilestoneTimeline milestones={milestones} />
              </motion.div>
            </div>
          </section>

          {/* Section Divider */}
          <SectionDivider variant="success" />

          {/* Courses Grid */}
          <section className="py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-6">
                <SectionHeader
                  title={getTranslation('courses', language)}
                  subtitle="Continue your learning journey"
                  icon={BookOpen}
                  iconGradient="from-blue-500 to-indigo-600"
                />
                <motion.button
                  whileHover={{ scale: 1.05, x: 2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentStep('allCourses')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:shadow-lg transition-all shadow-blue-500/25 focus-ring"
                  type="button"
                  aria-label="View all courses"
                >
                  <span className="hidden sm:inline">View All</span>
                  <span className="sm:hidden">All</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </motion.button>
              </div>

              {courses.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                  {courses.map((course, index) => {
                    const completedModules = course.modules.filter(m => m.isCompleted).length;
                    const progress = Math.round((completedModules / course.modules.length) * 100);

                    return (
                      <CourseCard
                        key={course.id}
                        course={course}
                        progress={progress}
                        index={index}
                        onClick={() => handleCourseClick(course)}
                        language={language}
                        isRecommended={course.id === recommendedCourse.id}
                      />
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  icon={BookOpen}
                  title="No Courses Available"
                  description="Courses are being prepared for you. Check back soon to start your learning journey!"
                  variant="default"
                />
              )}
            </div>
          </section>

          {/* Section Divider */}
          <SectionDivider variant="warning" showDots />

          {/* Motivational CTA - Enhanced */}
          <section className="py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 p-8 sm:p-10 md:p-12 text-center text-white shadow-2xl"
                style={{ boxShadow: '0 25px 80px -12px rgba(16, 185, 129, 0.5)' }}
              >
                {/* Background decoration */}
                <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 animate-pulse" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
                  {/* Grid pattern */}
                  <div className="absolute inset-0 opacity-5" style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
                    backgroundSize: '24px 24px'
                  }} />
                </div>

                <div className="relative z-10">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="w-24 h-24 mx-auto rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 shadow-xl ring-4 ring-white/30"
                  >
                    <Heart className="w-12 h-12 drop-shadow-lg" aria-hidden="true" />
                  </motion.div>

                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 drop-shadow-sm"
                  >
                    Every Step Counts!
                  </motion.h3>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-emerald-50 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-6 leading-relaxed font-medium"
                  >
                    You're building financial skills that will benefit your family for generations. 
                    Keep learning, keep growing. 🌱
                  </motion.p>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="text-sm sm:text-base text-emerald-100 font-medium"
                    lang="hi"
                  >
                    आप अपने परिवार के लिए वित्तीय कौशल बना रहे हैं •
                    আপনি আপনার পরিবারের জন্য আর্থিক দক্ষতা তৈরি করছেন
                  </motion.p>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* Bottom Navigation - Enhanced with better touch targets */}
        <nav
          className="fixed bottom-0 left-0 right-0 bg-white/98 backdrop-blur-xl border-t border-gray-200/50 px-4 py-2 z-50 shadow-2xl shadow-gray-900/5 safe-bottom"
          role="navigation"
          aria-label="Main navigation"
        >
          <div className="max-w-lg mx-auto flex justify-around items-center gap-2">
            {[
              { icon: TrendingUp, label: getTranslation('dashboard', language), active: true, badge: null, action: null },
              { icon: BookOpen, label: getTranslation('courses', language), active: false, badge: courses.filter(c => !c.modules.every(m => m.isCompleted)).length, action: 'allCourses' as const },
              { icon: User, label: getTranslation('profile', language), active: false, badge: null, action: null }
            ].map((item, index) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, type: 'spring', stiffness: 300 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => item.action && setCurrentStep(item.action)}
                className={`
                  relative flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl transition-all duration-300 min-w-[72px] min-h-[64px]
                  ${item.active
                    ? 'bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 shadow-md shadow-blue-100'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50 active:bg-gray-100'
                  }
                `}
                aria-current={item.active ? 'page' : undefined}
                aria-label={`${item.label}${item.badge ? `, ${item.badge} items` : ''}`}
                type="button"
              >
                {/* Badge indicator */}
                {item.badge && item.badge > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 bg-red-500 text-white text-xs font-black rounded-full flex items-center justify-center ring-2 ring-white"
                  >
                    {item.badge > 9 ? '9+' : item.badge}
                  </motion.span>
                )}
                
                {/* Icon */}
                <item.icon className={`w-6 h-6 ${item.active ? 'drop-shadow-sm' : ''}`} aria-hidden="true" />
                
                {/* Label */}
                <span className={`text-xs font-semibold ${item.active ? 'text-blue-600' : ''}`}>
                  {item.label}
                </span>
                
                {/* Active indicator dot */}
                {item.active && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-blue-600"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </nav>

        {/* Disclaimer */}
        <div className="fixed bottom-20 left-0 right-0 z-40">
          <DisclaimerBanner variant="footer" />
        </div>
      </div>

      {/* Quick Actions FAB */}
      <QuickActionsFAB
        actions={[
          {
            icon: <Play className="w-5 h-5" />,
            label: 'Resume Learning',
            color: 'from-blue-500 to-indigo-600',
            onClick: () => handleCourseClick(recommendedCourse),
          },
          {
            icon: <Target className="w-5 h-5" />,
            label: 'View Progress',
            color: 'from-emerald-500 to-teal-600',
            onClick: () => {
              const progressSection = document.getElementById('progress-section');
              progressSection?.scrollIntoView({ behavior: 'smooth' });
            },
          },
          {
            icon: <Award className="w-5 h-5" />,
            label: 'Achievements',
            color: 'from-purple-500 to-pink-600',
            onClick: () => setShowCelebration(true),
          },
        ]}
      />

      {/* Celebration Modal */}
      <CelebrationModal
        isOpen={showCelebration}
        onClose={() => setShowCelebration(false)}
        type="streak"
        title="🔥 5 Day Streak!"
        description="You've been learning consistently for 5 days. Amazing dedication!"
        points={50}
      />
    </>
  );
};

export default StudentDashboard;
