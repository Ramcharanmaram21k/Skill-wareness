/**
 * Premium Facilitator Dashboard
 * ==============================
 * Beautiful UI for SHG Facilitators with:
 * - Unique emerald/teal color scheme
 * - Calendar heatmap for activity tracking
 * - Enhanced timeline for recent activity
 * - Animated stat cards with trends
 * - SHG performance overview
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, UserCheck, BookOpen, TrendingUp, ArrowUp, ArrowDown,
  Sparkles, Heart, Star, Clock, ChevronRight, Activity,
  Calendar, Award, Filter, Download,
  LayoutGrid
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { facilitatorStats } from '@/data/courses';
import { DisclaimerBanner } from '@/components/ui/DisclaimerBanner';
import {
  AnimatedBackground,
  DashboardHeader,
  StatCard,
  SectionHeader,
  SkipNavigation,
  OfflineIndicator,
  KeyboardShortcuts
} from '@/components/common';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// Generate mock heatmap data (past 12 weeks)
const generateHeatmapData = () => {
  const data: { date: string; value: number }[] = [];
  const today = new Date();

  for (let i = 83; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    // Generate realistic activity patterns (weekdays higher than weekends)
    const dayOfWeek = date.getDay();
    const baseValue = dayOfWeek === 0 || dayOfWeek === 6 ? 0 : Math.random() * 0.5 + 0.3;
    const value = Math.random() < 0.2 ? 0 : Math.floor(baseValue * 10);

    data.push({
      date: date.toISOString().split('T')[0],
      value,
    });
  }

  return data;
};

// Calendar Heatmap Component
const CalendarHeatmap: React.FC = () => {
  const data = useMemo(() => generateHeatmapData(), []);
  const prefersReducedMotion = useReducedMotion();

  const getColorIntensity = (value: number) => {
    if (value === 0) return 'bg-gray-100';
    if (value <= 2) return 'bg-emerald-200';
    if (value <= 4) return 'bg-emerald-400';
    if (value <= 7) return 'bg-emerald-500';
    return 'bg-emerald-600';
  };

  const weeks = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-1 min-w-max">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.map((day, dayIndex) => (
              <motion.div
                key={day.date}
                initial={prefersReducedMotion ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: (weekIndex * 7 + dayIndex) * 0.005 }}
                className={`w-3 h-3 rounded-sm ${getColorIntensity(day.value)} 
                           hover:ring-2 hover:ring-emerald-300 transition-all cursor-pointer`}
                title={`${day.date}: ${day.value} activities`}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
        <span>Less</span>
        <div className="flex gap-0.5">
          <div className="w-3 h-3 rounded-sm bg-gray-100" />
          <div className="w-3 h-3 rounded-sm bg-emerald-200" />
          <div className="w-3 h-3 rounded-sm bg-emerald-400" />
          <div className="w-3 h-3 rounded-sm bg-emerald-500" />
          <div className="w-3 h-3 rounded-sm bg-emerald-600" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
};

// Activity Timeline Item
const TimelineItem: React.FC<{
  activity: {
    id: string;
    type: 'session' | 'enrollment' | 'completion' | 'milestone';
    title: string;
    description: string;
    time: string;
    icon: React.ReactNode;
  };
  index: number;
  isLast: boolean;
}> = ({ activity, index, isLast }) => {
  const { ref, isVisible } = useIntersectionObserver({ triggerOnce: true, delay: index * 100 });

  const iconColors = {
    session: 'bg-gradient-to-br from-blue-500 to-indigo-600',
    enrollment: 'bg-gradient-to-br from-emerald-500 to-teal-600',
    completion: 'bg-gradient-to-br from-amber-500 to-orange-600',
    milestone: 'bg-gradient-to-br from-purple-500 to-pink-600',
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      className="relative flex gap-4"
    >
      {/* Line */}
      {!isLast && (
        <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-gray-200" />
      )}

      {/* Icon */}
      <div className={`w-10 h-10 rounded-xl ${iconColors[activity.type]} flex items-center justify-center text-white flex-shrink-0 shadow-lg relative z-10`}>
        {activity.icon}
      </div>

      {/* Content */}
      <div className="flex-1 pb-8">
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-start justify-between mb-1">
            <h4 className="font-semibold text-gray-800">{activity.title}</h4>
            <span className="text-xs text-gray-400">{activity.time}</span>
          </div>
          <p className="text-sm text-gray-600">{activity.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

// SHG Performance Card
const SHGCard: React.FC<{
  shg: {
    name: string;
    members: number;
    progress: number;
    trend: number;
    lastActive: string;
  };
  index: number;
}> = ({ shg, index }) => {
  const { ref, isVisible } = useIntersectionObserver({ triggerOnce: true, delay: index * 100 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      className="bg-white rounded-2xl p-5 border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
          {shg.name.charAt(0)}
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${shg.trend >= 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
          }`}>
          {shg.trend >= 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
          {Math.abs(shg.trend)}%
        </div>
      </div>

      <h4 className="font-bold text-gray-800 mb-1">{shg.name}</h4>
      <p className="text-sm text-gray-500 mb-4">{shg.members} members</p>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-gray-500">Course Progress</span>
          <span className="font-bold text-emerald-600">{shg.progress}%</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={isVisible ? { width: `${shg.progress}%` } : { width: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-1 text-xs text-gray-400">
        <Clock className="w-3 h-3" />
        <span>Last active: {shg.lastActive}</span>
      </div>
    </motion.div>
  );
};

// Weekly Sessions Chart (Simple bar visualization)
const WeeklyChart: React.FC<{ data: number[] }> = ({ data }) => {
  const maxValue = Math.max(...data);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex items-end gap-2 h-32">
      {data.map((value, index) => (
        <div key={index} className="flex-1 flex flex-col items-center gap-2">
          <motion.div
            initial={prefersReducedMotion ? { height: `${(value / maxValue) * 100}%` } : { height: 0 }}
            whileInView={{ height: `${(value / maxValue) * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="w-full bg-gradient-to-t from-emerald-500 to-teal-400 rounded-t-lg min-h-[8px]"
          />
          <span className="text-xs text-gray-500">{days[index]}</span>
        </div>
      ))}
    </div>
  );
};

export const FacilitatorDashboard: React.FC = () => {
  const { user } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<'overview' | 'shgs' | 'activity'>('overview');

  // Mock data
  const shgData = [
    { name: 'Shakti SHG', members: 15, progress: 78, trend: 12, lastActive: '2 hours ago' },
    { name: 'Unnati SHG', members: 12, progress: 65, trend: 8, lastActive: '5 hours ago' },
    { name: 'Asha SHG', members: 18, progress: 45, trend: -3, lastActive: '1 day ago' },
    { name: 'Pratibha SHG', members: 14, progress: 92, trend: 15, lastActive: '30 mins ago' },
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'session' as const,
      title: 'Training Session Completed',
      description: 'Conducted financial literacy session for Shakti SHG',
      time: '2 hours ago',
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      id: '2',
      type: 'enrollment' as const,
      title: 'New Member Enrolled',
      description: 'Priya joined Unnati SHG and started Course 1',
      time: '5 hours ago',
      icon: <UserCheck className="w-5 h-5" />,
    },
    {
      id: '3',
      type: 'completion' as const,
      title: 'Course Milestone',
      description: '5 members from Asha SHG completed Module 3',
      time: '1 day ago',
      icon: <Award className="w-5 h-5" />,
    },
    {
      id: '4',
      type: 'milestone' as const,
      title: 'Weekly Goal Achieved',
      description: 'Your team reached 100+ learning hours this week!',
      time: '2 days ago',
      icon: <Star className="w-5 h-5" />,
    },
  ];

  const weeklySessionData = [5, 8, 6, 9, 7, 3, 2];

  return (
    <>
      <SkipNavigation mainContentId="facilitator-dashboard" />
      <OfflineIndicator />
      <KeyboardShortcuts />

      <div className="min-h-screen bg-gray-50 relative overflow-x-hidden">
        {/* Animated Background with facilitator colors */}
        <AnimatedBackground variant="facilitator" showBlobs={!prefersReducedMotion} blurIntensity="low" />

        {/* Header */}
        <DashboardHeader
          icon={Users}
          iconGradient="from-emerald-500 to-teal-600"
          showSettings
        />

        <main id="facilitator-dashboard" className="relative z-10 pb-20" role="main">
          {/* Hero Stats Section */}
          <section className="py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              {/* Welcome message */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="w-6 h-6 text-emerald-500" />
                  <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                    Facilitator Dashboard
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                  Welcome back, {user?.name || 'Facilitator'}!
                </h1>
                <p className="text-gray-600 mt-2">
                  Your impact matters. Here's how your SHGs are progressing today.
                </p>
              </motion.div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
                <StatCard
                  icon={Users}
                  label="Total SHGs"
                  value={facilitatorStats.totalSHGs}
                  gradient="from-emerald-500 to-teal-600"
                  trend={5}
                  delay={0.1}
                />
                <StatCard
                  icon={UserCheck}
                  label="Active Learners"
                  value={facilitatorStats.activeLearners}
                  gradient="from-cyan-500 to-blue-600"
                  trend={12}
                  delay={0.2}
                />
                <StatCard
                  icon={Award}
                  label="Women Trained"
                  value={facilitatorStats.womenTrained}
                  gradient="from-amber-500 to-orange-600"
                  trend={8}
                  delay={0.3}
                />
                <StatCard
                  icon={TrendingUp}
                  label="Completion Rate"
                  value={`${facilitatorStats.completionRate}%`}
                  gradient="from-purple-500 to-pink-600"
                  delay={0.4}
                />
              </div>

              {/* Tab Navigation - Enhanced */}
              <div className="flex gap-2 bg-white rounded-xl p-1.5 shadow-sm border border-gray-100 w-fit mb-8">
                {(['overview', 'shgs', 'activity'] as const).map((tab) => (
                  <motion.button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    whileHover={{ scale: activeTab === tab ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`
                      px-5 py-2.5 rounded-lg font-semibold text-sm transition-all 
                      min-h-[44px] min-w-[100px] focus-ring relative
                      ${activeTab === tab
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25'
                        : 'text-gray-600 hover:bg-gray-100'
                      }
                    `}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    aria-controls={`${tab}-panel`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    {activeTab === tab && (
                      <motion.div
                        layoutId="activeFacilitatorTab"
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600"
                        style={{ zIndex: -1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          </section>

          {/* Overview Tab */}
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.section
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="px-4 sm:px-6 lg:px-8"
              >
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Activity Heatmap */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100/50 border border-gray-100"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-800">Activity Heatmap</h3>
                          <p className="text-sm text-gray-500">Past 12 weeks</p>
                        </div>
                      </div>
                    </div>
                    <CalendarHeatmap />
                  </motion.div>

                  {/* Weekly Sessions Chart */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100/50 border border-gray-100"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg">
                          <Activity className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-800">Weekly Sessions</h3>
                          <p className="text-sm text-gray-500">This week's activity</p>
                        </div>
                      </div>
                      <span className="text-2xl font-bold text-emerald-600">
                        {weeklySessionData.reduce((a, b) => a + b, 0)}
                      </span>
                    </div>
                    <WeeklyChart data={weeklySessionData} />
                  </motion.div>

                  {/* Top Performing SHGs */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100/50 border border-gray-100 lg:col-span-2"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <SectionHeader
                        title="Top Performing SHGs"
                        subtitle="Based on course completion rate"
                        icon={TrendingUp}
                        iconGradient="from-amber-500 to-orange-600"
                        animate={false}
                      />
                      <button className="px-4 py-2 text-sm font-medium text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors flex items-center gap-2">
                        View All
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {shgData.map((shg, index) => (
                        <SHGCard key={shg.name} shg={shg} index={index} />
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.section>
            )}

            {activeTab === 'shgs' && (
              <motion.section
                key="shgs"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="px-4 sm:px-6 lg:px-8"
              >
                <div className="max-w-7xl mx-auto">
                  <div className="flex items-center justify-between mb-6">
                    <SectionHeader
                      title="All SHGs"
                      subtitle="Manage and monitor your Self Help Groups"
                      icon={LayoutGrid}
                      iconGradient="from-emerald-500 to-teal-600"
                      animate={false}
                    />
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Filter className="w-5 h-5 text-gray-500" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Download className="w-5 h-5 text-gray-500" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {shgData.map((shg, index) => (
                      <SHGCard key={shg.name} shg={shg} index={index} />
                    ))}
                  </div>
                </div>
              </motion.section>
            )}

            {activeTab === 'activity' && (
              <motion.section
                key="activity"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="px-4 sm:px-6 lg:px-8"
              >
                <div className="max-w-3xl mx-auto">
                  <SectionHeader
                    title="Recent Activity"
                    subtitle="Your latest actions and updates"
                    icon={Activity}
                    iconGradient="from-purple-500 to-pink-600"
                    animate={false}
                  />
                  <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg shadow-gray-100/50 border border-gray-100">
                    {recentActivities.map((activity, index) => (
                      <TimelineItem
                        key={activity.id}
                        activity={activity}
                        index={index}
                        isLast={index === recentActivities.length - 1}
                      />
                    ))}
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {/* Impact Summary */}
          <section className="py-12 px-4 sm:px-6 lg:px-8 mt-8">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 p-8 md:p-10 text-white"
                style={{ boxShadow: '0 25px 80px -12px rgba(16, 185, 129, 0.4)' }}
              >
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
                </div>

                <div className="relative z-10 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="w-16 h-16 mx-auto rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6"
                  >
                    <Heart className="w-8 h-8" />
                  </motion.div>

                  <h3 className="text-2xl md:text-3xl font-bold mb-3">
                    Your Impact This Month
                  </h3>
                  <p className="text-emerald-100 text-lg max-w-xl mx-auto mb-6">
                    You've helped <span className="font-bold text-white">127 women</span> learn valuable
                    financial skills. Your dedication is changing lives!
                  </p>

                  <div className="flex flex-wrap justify-center gap-4">
                    <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl">
                      <span className="text-2xl font-bold">24</span>
                      <p className="text-xs text-emerald-100">Sessions Held</p>
                    </div>
                    <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl">
                      <span className="text-2xl font-bold">156</span>
                      <p className="text-xs text-emerald-100">Hours Taught</p>
                    </div>
                    <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl">
                      <span className="text-2xl font-bold">98%</span>
                      <p className="text-xs text-emerald-100">Satisfaction</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* Disclaimer */}
        <div className="fixed bottom-0 left-0 right-0">
          <DisclaimerBanner variant="footer" />
        </div>
      </div>
    </>
  );
};

export default FacilitatorDashboard;
