/**
 * All Courses Page
 * Dedicated page displaying all available learning modules
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, Search, X, Filter, Grid3x3, List, ArrowLeft,
  Clock, TrendingUp, Award, ChevronRight, Play, Check, ArrowRight
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getTranslation } from '@/data/courses';
import { EmptyState } from '@/components/common';
import { LinearProgress } from '@/components/ui/LinearProgress';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Course } from '@/types';

// Course Card Component (extracted and reusable)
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
      {/* Recommended badge */}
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

      <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg shadow-gray-100/50 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-300 hover:-translate-y-1">
        {/* Thumbnail */}
        <div className="relative h-48 sm:h-44 overflow-hidden bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
          {/* Completion overlay */}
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

          {/* Progress ring */}
          {progress > 0 && progress < 100 && (
            <div className="absolute top-3 left-3 w-12 h-12">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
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

          {/* Progress bar */}
          {progress > 0 && (
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gray-200/30 backdrop-blur-sm">
              <motion.div
                initial={{ width: 0 }}
                animate={isVisible ? { width: `${progress}%` } : { width: 0 }}
                transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
              />
            </div>
          )}

          {/* Difficulty badge */}
          <div className={`absolute top-3 right-3 px-3 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r ${config.gradient} shadow-lg backdrop-blur-sm ring-1 ring-white/30`}>
            {config.label}
          </div>

          {/* Play overlay */}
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

        {/* Content */}
        <div className="p-5 sm:p-6">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors leading-tight">
            {title}
          </h3>
          <p className="text-gray-600 text-sm sm:text-base mb-4 line-clamp-2 leading-relaxed">
            {description}
          </p>

          {/* Progress bar */}
          {progress > 0 && (
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Progress</span>
                <span className="text-sm font-black text-blue-600 tabular-nums">{progress}%</span>
              </div>
              <LinearProgress progress={progress} height={8} />
            </div>
          )}

          {/* Meta info */}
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

          {/* CTA Button */}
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

export const AllCourses: React.FC = () => {
  const {
    language,
    courses,
    setCurrentCourse,
    setCurrentModuleIndex,
    setCurrentStep,
    getCourseProgress
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleCourseClick = (course: Course) => {
    setCurrentCourse(course);
    const firstIncompleteIndex = course.modules.findIndex(m => !m.isCompleted);
    setCurrentModuleIndex(firstIncompleteIndex !== -1 ? firstIncompleteIndex : 0);
    setCurrentStep('course');
  };

  // Filter courses based on search and difficulty
  const filteredCourses = courses.filter(course => {
    const title = course.titleTranslations[language as keyof typeof course.titleTranslations] || course.title;
    const description = course.descriptionTranslations[language as keyof typeof course.descriptionTranslations] || course.description;
    
    const matchesSearch = searchQuery === '' || 
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDifficulty = filterDifficulty === 'all' || course.difficulty === filterDifficulty;
    
    return matchesSearch && matchesDifficulty;
  });

  const completedCount = courses.filter(c => c.modules.every(m => m.isCompleted)).length;
  const inProgressCount = courses.filter(c => c.modules.some(m => m.isCompleted) && !c.modules.every(m => m.isCompleted)).length;
  const notStartedCount = courses.filter(c => !c.modules.some(m => m.isCompleted)).length;

  return (
    <div className="relative min-h-screen bg-gray-50">
      {/* FIX: Sticky Header Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Back to Dashboard */}
            <motion.button
              whileHover={{ x: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentStep('dashboard')}
              className="inline-flex items-center gap-2 text-gray-700 hover:text-gray-900 font-semibold transition-colors focus-ring rounded-lg px-3 py-2"
              type="button"
              aria-label="Back to dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </motion.button>

            {/* Page Title */}
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900 hidden sm:block">All Courses</h1>
            </div>

            {/* Stats Badge */}
            <div className="flex items-center gap-2 text-sm font-semibold">
              <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full">
                {courses.length} Total
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 pb-20 pt-0" role="main">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-1/2 -left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-white/20">
                <BookOpen className="w-6 h-6 text-white" />
                <span className="text-white font-bold">All Learning Modules</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 drop-shadow-lg">
                Your Learning Journey
              </h1>
              <p className="text-white/90 text-lg sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
                Explore all available courses and continue building your financial knowledge
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20"
                >
                  <div className="text-3xl font-black text-white mb-1">{completedCount}</div>
                  <div className="text-white/80 text-sm font-semibold">Completed</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20"
                >
                  <div className="text-3xl font-black text-white mb-1">{inProgressCount}</div>
                  <div className="text-white/80 text-sm font-semibold">In Progress</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20"
                >
                  <div className="text-3xl font-black text-white mb-1">{notStartedCount}</div>
                  <div className="text-white/80 text-sm font-semibold">Not Started</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="sticky top-[72px] z-40 bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              {/* Search */}
              <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses..."
                  className="w-full pl-12 pr-12 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none focus:ring-0 transition-colors text-gray-900 placeholder:text-gray-400 font-medium"
                  aria-label="Search courses"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label="Clear search"
                    type="button"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Difficulty Filter */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Filter className="w-5 h-5 text-gray-500" aria-hidden="true" />
                <select
                  value={filterDifficulty}
                  onChange={(e) => setFilterDifficulty(e.target.value as any)}
                  className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none focus:ring-0 transition-colors font-semibold text-gray-700 bg-white cursor-pointer"
                  aria-label="Filter by difficulty"
                >
                  <option value="all">All Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  aria-label="Grid view"
                  type="button"
                >
                  <Grid3x3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'list'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  aria-label="List view"
                  type="button"
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Active filters indicator */}
            {(searchQuery || filterDifficulty !== 'all') && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 flex items-center gap-2 text-sm text-gray-600"
              >
                <span className="font-semibold">Showing {filteredCourses.length} of {courses.length} courses</span>
                {filterDifficulty !== 'all' && (
                  <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold">
                    {filterDifficulty}
                  </span>
                )}
              </motion.div>
            )}
          </div>
        </section>

        {/* Courses Grid */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {filteredCourses.length > 0 ? (
              <motion.div
                layout
                className={`
                  grid gap-8
                  ${viewMode === 'grid' 
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                    : 'grid-cols-1 max-w-3xl mx-auto'
                  }
                `}
              >
                <AnimatePresence mode="popLayout">
                  {filteredCourses.map((course, index) => {
                    const progress = getCourseProgress(course.id);
                    const completedModules = course.modules.filter(m => m.isCompleted).length;
                    const calculatedProgress = Math.round((completedModules / course.modules.length) * 100);
                    
                    return (
                      <CourseCard
                        key={course.id}
                        course={course}
                        progress={calculatedProgress}
                        index={index}
                        onClick={() => handleCourseClick(course)}
                        language={language}
                      />
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            ) : (
              <EmptyState
                icon={BookOpen}
                title="No Courses Found"
                description={searchQuery 
                  ? `No courses match "${searchQuery}". Try a different search term.`
                  : "No courses match your selected filters. Try changing the difficulty level."
                }
                variant="default"
              />
            )}
          </div>
        </section>
      </main>
    </div>
  );
};
