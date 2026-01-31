import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { BookOpen, Award, TrendingUp, User, LogOut, Sparkles, Target, Clock, Star, ChevronRight, Play, CheckCircle2, Heart, Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getTranslation, courses, milestones } from '@/data/courses';
import { CircularProgress } from '@/components/ui/CircularProgress';
import { LinearProgress } from '@/components/ui/LinearProgress';
import { MilestoneTimeline } from '@/components/ui/MilestoneTimeline';
import { DisclaimerBanner } from '@/components/ui/DisclaimerBanner';
import type { Course } from '@/types';

/**
 * Premium Student Dashboard
 * Features:
 * - Hero section with parallax effect
 * - Animated progress cards
 * - Course cards with hover effects
 * - Scroll-triggered animations
 * - Floating achievement badges
 */

// Animated counter hook
const useCounter = (end: number, duration: number = 2000, start: number = 0, isActive: boolean = true) => {
  const [count, setCount] = useState(start);

  useEffect(() => {
    if (!isActive) return;

    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(start + (end - start) * easeOutQuart));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, start, isActive]);

  return count;
};

// Stats Card Component
const StatsCard: React.FC<{
  icon: React.ReactNode;
  value: number | string;
  label: string;
  color: string;
  delay: number;
}> = ({ icon, value, label, color, delay }) => {
  const animatedValue = useCounter(typeof value === 'number' ? value : 0, 2000, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className="stat-card group hover:scale-105 transition-transform duration-300"
      style={{ background: 'rgba(255,255,255,0.95)' }}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-gradient-to-br ${color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <div className="text-3xl font-bold text-gray-800 mb-1">
        {typeof value === 'number' ? animatedValue : value}
      </div>
      <div className="text-sm text-gray-500">{label}</div>
    </motion.div>
  );
};

// Course Card Component
const CourseCard: React.FC<{
  course: Course;
  progress: number;
  index: number;
  onClick: () => void;
  language: string;
}> = ({ course, progress, index, onClick, language }) => {
  const title = course.titleTranslations[language as keyof typeof course.titleTranslations] || course.title;
  const description = course.descriptionTranslations[language as keyof typeof course.descriptionTranslations] || course.description;

  const difficultyColors = {
    beginner: 'from-emerald-500 to-teal-500',
    intermediate: 'from-amber-500 to-orange-500',
    advanced: 'from-rose-500 to-pink-500'
  };

  const difficultyLabels = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="awareness-card group cursor-pointer"
      onClick={onClick}
    >
      {/* Thumbnail with gradient overlay */}
      <div className="relative h-44 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center">
          <motion.span
            className="text-7xl"
            whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.5 }}
          >
            {course.thumbnail}
          </motion.span>
        </div>

        {/* Progress overlay */}
        {progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gray-200/50 backdrop-blur-sm">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${progress}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
            />
          </div>
        )}

        {/* Difficulty badge */}
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${difficultyColors[course.difficulty]}`}>
          {difficultyLabels[course.difficulty]}
        </div>

        {/* Play button overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1 }}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl">
              <Play className="w-8 h-8 text-blue-600 ml-1" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 text-sm mb-5 line-clamp-2">
          {description}
        </p>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-500">Progress</span>
            <span className="text-xs font-semibold text-blue-600">{progress}%</span>
          </div>
          <LinearProgress progress={progress} height={6} />
        </div>

        {/* Meta info */}
        <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-100 pt-4">
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            {course.modules.length} {getTranslation('modules', language).toLowerCase()}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {course.totalDuration} {getTranslation('minutes', language).toLowerCase()}
          </div>
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`
            w-full mt-5 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300
            ${progress > 0
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/25'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }
          `}
        >
          {progress > 0 ? (
            <>
              {getTranslation('continueLearning', language)}
              <ChevronRight className="w-4 h-4" />
            </>
          ) : (
            <>
              {getTranslation('startCourse', language)}
              <Play className="w-4 h-4" />
            </>
          )}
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
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const handleCourseClick = (course: Course) => {
    setCurrentCourse(course);
    setCurrentModuleIndex(0);
    setCurrentStep('course');
  };

  const overallProgress = Math.round(
    courses.reduce((acc, course) => {
      const completedModules = course.modules.filter(m => m.isCompleted).length;
      return acc + (completedModules / course.modules.length);
    }, 0) / courses.length * 100
  );

  const completedCourses = courses.filter(c =>
    c.modules.every(m => m.isCompleted)
  ).length;

  const totalModulesCompleted = courses.reduce((acc, course) =>
    acc + course.modules.filter(m => m.isCompleted).length, 0
  );

  return (
    <div ref={containerRef} className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Animated Background */}
      <div className="blob-bg">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25"
            >
              <BookOpen className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-bold text-gray-800 text-lg"
              >
                {getTranslation('welcomeBack', language)}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-sm text-gray-500"
              >
                {user?.name}
              </motion.p>
            </div>
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setCurrentStep('language')}
            className="p-3 hover:bg-gray-100 rounded-xl transition-colors group"
          >
            <LogOut className="w-5 h-5 text-gray-500 group-hover:text-gray-700 transition-colors" />
          </motion.button>
        </div>
      </header>

      <main className="relative z-10 pb-32">
        {/* Hero Progress Section */}
        <motion.section
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative py-12 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 md:p-12 text-white"
              style={{
                boxShadow: '0 25px 80px -12px rgba(59, 130, 246, 0.4)'
              }}
            >
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
              </div>

              <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10">
                {/* Progress Circle */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                  className="relative"
                >
                  <CircularProgress
                    progress={overallProgress}
                    size={160}
                    strokeWidth={8}
                  />
                  {/* Sparkle effects */}
                  <motion.div
                    className="absolute -top-2 -right-2"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-6 h-6 text-yellow-300" />
                  </motion.div>
                </motion.div>

                {/* Text Content */}
                <div className="flex-1 text-center lg:text-left">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm mb-4"
                  >
                    <Zap className="w-4 h-4 text-yellow-300" />
                    <span>Keep going, you're doing great!</span>
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-3xl md:text-4xl font-bold mb-3"
                  >
                    {getTranslation('yourProgress', language)}
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-blue-100 text-lg mb-6"
                  >
                    {overallProgress}% {getTranslation('completed', language).toLowerCase()} • {totalModulesCompleted} modules finished
                  </motion.p>

                  {/* Quick Stats */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="flex flex-wrap justify-center lg:justify-start gap-6"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xl font-bold">{completedCourses}</div>
                        <div className="text-xs text-blue-200">Courses Done</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                        <Target className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xl font-bold">{courses.length - completedCourses}</div>
                        <div className="text-xs text-blue-200">In Progress</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                        <Star className="w-5 h-5 text-yellow-300" />
                      </div>
                      <div>
                        <div className="text-xl font-bold">4.8</div>
                        <div className="text-xs text-blue-200">Avg Score</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Stats Cards */}
        <section className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <StatsCard
                icon={<BookOpen className="w-6 h-6" />}
                value={courses.length}
                label="Total Courses"
                color="from-blue-500 to-indigo-500"
                delay={0.1}
              />
              <StatsCard
                icon={<CheckCircle2 className="w-6 h-6" />}
                value={totalModulesCompleted}
                label="Modules Completed"
                color="from-emerald-500 to-teal-500"
                delay={0.2}
              />
              <StatsCard
                icon={<Clock className="w-6 h-6" />}
                value="2.5h"
                label="Time Invested"
                color="from-amber-500 to-orange-500"
                delay={0.3}
              />
              <StatsCard
                icon={<Award className="w-6 h-6" />}
                value={3}
                label="Badges Earned"
                color="from-purple-500 to-pink-500"
                delay={0.4}
              />
            </div>
          </div>
        </section>

        {/* Learning Journey */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between mb-8"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/25">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {getTranslation('myLearning', language)}
                  </h2>
                  <p className="text-sm text-gray-500">Your achievement timeline</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="premium-card p-8"
            >
              <MilestoneTimeline milestones={milestones} />
            </motion.div>
          </div>
        </section>

        {/* Courses Grid */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between mb-8"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {getTranslation('courses', language)}
                  </h2>
                  <p className="text-sm text-gray-500">Continue your learning journey</p>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* Motivational CTA */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 p-8 md:p-12 text-center text-white"
              style={{
                boxShadow: '0 25px 80px -12px rgba(16, 185, 129, 0.4)'
              }}
            >
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
              </div>

              <div className="relative z-10">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  className="w-20 h-20 mx-auto rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6"
                >
                  <Heart className="w-10 h-10" />
                </motion.div>

                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Every Step Counts!
                </h3>
                <p className="text-emerald-100 text-lg max-w-xl mx-auto mb-6">
                  You're building financial skills that will benefit your family for generations. Keep learning, keep growing.
                </p>
                <p className="text-sm text-emerald-200">
                  आप अपने परिवार के लिए वित्तीय कौशल बना रहे हैं •
                  আপনি আপনার পরিবারের জন্য আর্থিক দক্ষতা তৈরি করছেন
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-200/50 px-4 py-3 z-50">
        <div className="max-w-lg mx-auto flex justify-around">
          {[
            { icon: TrendingUp, label: getTranslation('dashboard', language), active: true },
            { icon: BookOpen, label: getTranslation('courses', language), active: false },
            { icon: User, label: getTranslation('profile', language), active: false }
          ].map((item, index) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 ${item.active
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </nav>

      {/* Disclaimer */}
      <div className="fixed bottom-20 left-0 right-0 z-40">
        <DisclaimerBanner variant="footer" />
      </div>
    </div>
  );
};
