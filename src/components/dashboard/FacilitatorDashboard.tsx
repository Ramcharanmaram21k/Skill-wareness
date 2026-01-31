import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, BookOpen, TrendingUp, ArrowUp, ArrowDown, LogOut, Sparkles, Heart, Star, Clock, ChevronRight, Activity, Target, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getTranslation, facilitatorStats } from '@/data/courses';
import { DisclaimerBanner } from '@/components/ui/DisclaimerBanner';

/**
 * Premium Facilitator Dashboard
 * A beautiful, engaging interface for SHG Facilitators
 * Features:
 * - Animated statistics cards
 * - Visual progress charts
 * - Recent activity feed
 * - Motivational elements
 */

// Animated counter hook
const useCounter = (
  end: number,
  duration: number = 2000,
  start: number = 0,
  delay: number = 0
) => {
  const [count, setCount] = useState(start);
  const [isStarted, setIsStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsStarted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!isStarted) return;

    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(start + (end - start) * easeOutQuart));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, start, isStarted]);

  return count;
};

// Stat Card Component
interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  trend?: number;
  color: string;
  gradient: string;
  delay: number;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, trend, gradient, delay }) => {
  const animatedValue = useCounter(
    typeof value === 'number' ? value : 0,
    2000,
    0,
    delay * 1000
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      {/* Hover glow effect */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
        style={{ background: gradient }}
      />

      <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
        {/* Top gradient accent */}
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ background: gradient }}
        />

        {/* Icon */}
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-500`}
          style={{ background: gradient }}
        >
          <div className="text-white">{icon}</div>
        </div>

        {/* Label */}
        <p className="text-gray-500 text-sm font-medium mb-2">{label}</p>

        {/* Value with trend */}
        <div className="flex items-end gap-3">
          <span className="text-3xl font-bold text-gray-800">
            {typeof value === 'number' ? animatedValue : value}
          </span>

          {trend !== undefined && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.3 }}
              className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${trend >= 0
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-red-100 text-red-700'
                }`}
            >
              {trend >= 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
              {Math.abs(trend)}%
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// Progress Bar Component
const AnimatedProgressBar: React.FC<{
  label: string;
  value: number;
  color: string;
  index: number;
}> = ({ label, value, color, index }) => (
  <div className="group">
    <div className="flex justify-between items-center mb-2">
      <span className="text-sm text-gray-600 font-medium">{label}</span>
      <span className="text-sm font-bold text-gray-800">{value}%</span>
    </div>
    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
      <motion.div
        className="h-full rounded-full relative"
        style={{ background: color }}
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 + index * 0.1, duration: 0.8, ease: "easeOut" }}
      >
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ delay: 1 + index * 0.1, duration: 0.8, repeat: Infinity, repeatDelay: 3 }}
        />
      </motion.div>
    </div>
  </div>
);

// Activity Item Component
const ActivityItem: React.FC<{
  name: string;
  action: string;
  course: string;
  time: string;
  index: number;
}> = ({ name, action, course, time, index }) => {
  const actionColors = {
    completed: { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCircle2 },
    started: { bg: 'bg-blue-100', text: 'text-blue-700', icon: BookOpen },
    joined: { bg: 'bg-purple-100', text: 'text-purple-700', icon: Users },
  };

  const config = actionColors[action as keyof typeof actionColors] || actionColors.started;
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
      className="flex items-center gap-4 p-4 rounded-xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-white transition-all duration-300 group cursor-pointer"
    >
      <div className={`w-12 h-12 rounded-xl ${config.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
        <Icon className={`w-6 h-6 ${config.text}`} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-800">
          <span className="font-semibold">{name}</span>
          <span className="text-gray-500"> {action} </span>
          <span className="font-semibold text-blue-600">{course}</span>
        </p>
        <p className="text-xs text-gray-400 mt-1">{time}</p>
      </div>

      <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-gray-500 group-hover:translate-x-1 transition-all duration-300" />
    </motion.div>
  );
};

export const FacilitatorDashboard: React.FC = () => {
  const { language, user, setCurrentStep } = useApp();

  const stats = [
    {
      icon: <Users className="w-7 h-7" />,
      label: getTranslation('totalSHGs', language),
      value: facilitatorStats.totalSHGs,
      trend: 12,
      color: 'from-blue-500 to-indigo-600',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #4f46e5 100%)'
    },
    {
      icon: <UserCheck className="w-7 h-7" />,
      label: getTranslation('womenTrained', language),
      value: facilitatorStats.womenTrained,
      trend: 8,
      color: 'from-emerald-500 to-teal-600',
      gradient: 'linear-gradient(135deg, #10b981 0%, #0d9488 100%)'
    },
    {
      icon: <BookOpen className="w-7 h-7" />,
      label: getTranslation('activeLearners', language),
      value: facilitatorStats.activeLearners,
      trend: -3,
      color: 'from-purple-500 to-violet-600',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
    },
    {
      icon: <TrendingUp className="w-7 h-7" />,
      label: getTranslation('completionRate', language),
      value: `${facilitatorStats.completionRate}%`,
      trend: 5,
      color: 'from-amber-500 to-orange-600',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)'
    }
  ];

  const recentActivity = [
    { name: 'Lakshmi Devi', action: 'completed', course: 'Budgeting Basics', time: '2 hours ago' },
    { name: 'Priya Sharma', action: 'started', course: 'Understanding Money', time: '4 hours ago' },
    { name: 'Anjali Das', action: 'completed', course: 'Risk Awareness', time: '1 day ago' },
    { name: 'Sunita Borah', action: 'joined', course: 'SHG Group B', time: '2 days ago' },
    { name: 'Meena Kumari', action: 'completed', course: 'Saving vs Investing', time: '3 days ago' },
  ];

  const shgDistribution = [
    { label: 'Active Learning', value: 45, color: 'linear-gradient(90deg, #10b981 0%, #14b8a6 100%)' },
    { label: 'Completed Courses', value: 30, color: 'linear-gradient(90deg, #3b82f6 0%, #6366f1 100%)' },
    { label: 'Just Started', value: 15, color: 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)' },
    { label: 'Inactive', value: 10, color: 'linear-gradient(90deg, #9ca3af 0%, #d1d5db 100%)' },
  ];

  const weeklyData = [45, 62, 58, 75, 68, 82, 71];

  return (
    <div className="min-h-screen bg-background relative">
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
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/25"
            >
              <UserCheck className="w-6 h-6 text-white" />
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
                {user?.name} - {getTranslation('facilitator', language)}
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

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Facilitator Dashboard</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            {getTranslation('dashboard', language)} Overview
          </h1>
          <p className="text-gray-500 text-lg">
            Monitor your SHG groups and track learner progress
          </p>
        </motion.div>

        {/* Stats Grid */}
        <section className="mb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <StatCard
                key={stat.label}
                {...stat}
                delay={index * 0.1}
              />
            ))}
          </div>
        </section>

        {/* Charts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {/* Weekly Progress Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Weekly Completion</h3>
                <p className="text-sm text-gray-500">Course completion trends</p>
              </div>
            </div>

            <div className="h-52 flex items-end justify-around gap-3">
              {weeklyData.map((value, i) => (
                <div key={i} className="flex flex-col items-center gap-2 flex-1">
                  <motion.div
                    className="w-full rounded-xl relative overflow-hidden"
                    style={{
                      background: value >= 70
                        ? 'linear-gradient(180deg, #10b981 0%, #14b8a6 100%)'
                        : value >= 50
                          ? 'linear-gradient(180deg, #3b82f6 0%, #6366f1 100%)'
                          : 'linear-gradient(180deg, #f59e0b 0%, #fbbf24 100%)'
                    }}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${value * 2}px` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.08, duration: 0.6, ease: "easeOut" }}
                  >
                    {/* Shimmer */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      initial={{ x: '-100%' }}
                      animate={{ x: '100%' }}
                      transition={{ delay: 1.2 + i * 0.08, duration: 0.8, repeat: Infinity, repeatDelay: 4 }}
                    />
                  </motion.div>
                  <span className="text-xs font-medium text-gray-500">W{i + 1}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* SHG Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">SHG Activity</h3>
                <p className="text-sm text-gray-500">Member distribution</p>
              </div>
            </div>

            <div className="space-y-5">
              {shgDistribution.map((item, i) => (
                <AnimatedProgressBar
                  key={item.label}
                  {...item}
                  index={i}
                />
              ))}
            </div>
          </motion.div>
        </section>

        {/* Recent Activity */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-10"
        >
          <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Recent Activity</h3>
                  <p className="text-sm text-gray-500">Latest updates from your groups</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-xl bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                View All
              </motion.button>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {recentActivity.map((activity, i) => (
              <ActivityItem key={i} {...activity} index={i} />
            ))}
          </div>
        </motion.section>

        {/* Motivational CTA */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 p-8 md:p-12 text-center text-white"
          style={{
            boxShadow: '0 25px 80px -12px rgba(16, 185, 129, 0.4)'
          }}
        >
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-72 h-72 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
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
              You're Making a Difference!
            </h3>
            <p className="text-emerald-100 text-lg max-w-xl mx-auto mb-6">
              Thanks to your dedication, <strong>{facilitatorStats.womenTrained}</strong> women are on their path to financial literacy. Keep inspiring them!
            </p>

            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/20 backdrop-blur-sm">
              <Star className="w-5 h-5 text-yellow-300" />
              <span className="font-medium">Top Facilitator Status</span>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer Disclaimer */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <DisclaimerBanner variant="footer" />
      </div>
    </div>
  );
};
