/**
 * Premium Government Dashboard
 * ============================
 * Executive-level dashboard with:
 * - Enhanced data visualizations
 * - District performance heatmap
 * - Trend charts and predictions
 * - Comparative YoY visualization
 * - Unique purple/violet theme
 * - Full accessibility support
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, MapPin, TrendingUp, BarChart3, Award, Building2,
  Globe, Target, Activity, ChevronRight,
  Sparkles, Download, Filter, FileText, ArrowUp,
  PieChart, Layers
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getTranslation, governmentStats } from '@/data/courses';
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

// District Heatmap Component
const DistrictHeatmap: React.FC<{ data: typeof governmentStats.districtWiseData }> = ({ data }) => {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null);

  const getHeatColor = (rate: number) => {
    if (rate >= 80) return 'bg-emerald-500';
    if (rate >= 60) return 'bg-emerald-400';
    if (rate >= 40) return 'bg-amber-400';
    if (rate >= 20) return 'bg-orange-400';
    return 'bg-red-400';
  };

  return (
    <div className="relative">
      <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2">
        {data.map((district, index) => (
          <motion.div
            key={district.district}
            initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.03 }}
            onMouseEnter={() => setHoveredDistrict(district.district)}
            onMouseLeave={() => setHoveredDistrict(null)}
            className={`
              relative aspect-square rounded-xl ${getHeatColor(district.completionRate)}
              flex items-center justify-center cursor-pointer
              hover:scale-110 hover:z-10 transition-all duration-300
              shadow-md hover:shadow-xl
            `}
          >
            <span className="text-white text-xs font-bold opacity-75">
              {district.district.slice(0, 2).toUpperCase()}
            </span>

            {/* Tooltip */}
            <AnimatePresence>
              {hoveredDistrict === district.district && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap z-20"
                >
                  <div className="font-bold">{district.district}</div>
                  <div>{district.completionRate}% complete</div>
                  <div>{district.womenCount.toLocaleString()} women</div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-6 text-xs text-gray-500">
        <span>Lower</span>
        <div className="flex gap-1">
          <div className="w-4 h-4 rounded bg-red-400" />
          <div className="w-4 h-4 rounded bg-orange-400" />
          <div className="w-4 h-4 rounded bg-amber-400" />
          <div className="w-4 h-4 rounded bg-emerald-400" />
          <div className="w-4 h-4 rounded bg-emerald-500" />
        </div>
        <span>Higher</span>
      </div>
    </div>
  );
};

// Donut Chart Component
const DonutChart: React.FC<{
  data: { label: string; value: number; color: string }[];
  centerLabel?: string;
  centerValue?: string;
}> = ({ data, centerLabel, centerValue }) => {
  const prefersReducedMotion = useReducedMotion();

  // Precompute segment data using reduce to avoid variable mutation
  const segments = useMemo(() => {
    const total = data.reduce((sum, item) => sum + item.value, 0);

    return data.reduce<{ items: Array<{ label: string; value: number; color: string; percent: number; offset: number }>; cumulative: number }>(
      (acc, item) => {
        const percent = (item.value / total) * 100;
        acc.items.push({ ...item, percent, offset: acc.cumulative });
        acc.cumulative += percent;
        return acc;
      },
      { items: [], cumulative: 0 }
    ).items;
  }, [data]);

  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        {segments.map((item, index) => (
          <motion.circle
            key={item.label}
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={item.color}
            strokeWidth="12"
            strokeDasharray={`${item.percent} ${100 - item.percent}`}
            strokeDashoffset={-item.offset}
            initial={prefersReducedMotion ? false : { strokeDasharray: `0 100` }}
            whileInView={{ strokeDasharray: `${item.percent} ${100 - item.percent}` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.1 }}
          />
        ))}
      </svg>

      {/* Center text */}
      {centerValue && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-gray-800">{centerValue}</span>
          {centerLabel && <span className="text-xs text-gray-500">{centerLabel}</span>}
        </div>
      )}

      {/* Legend */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 space-y-2">
        {segments.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-xs text-gray-600">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Enhanced Bar Chart with YoY comparison
const ComparisonBarChart: React.FC<{
  thisYear: number[];
  lastYear: number[];
  labels: string[];
}> = ({ thisYear, lastYear, labels }) => {
  const maxValue = Math.max(...thisYear, ...lastYear);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-purple-500" />
          <span className="text-gray-600">This Year</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-purple-200" />
          <span className="text-gray-600">Last Year</span>
        </div>
      </div>

      <div className="h-48 flex items-end gap-2">
        {thisYear.map((value, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full flex gap-0.5 h-36 items-end justify-center">
              {/* Last Year */}
              <motion.div
                className="w-2/5 bg-purple-200 rounded-t-sm"
                initial={prefersReducedMotion ? { height: `${(lastYear[idx] / maxValue) * 100}%` } : { height: 0 }}
                whileInView={{ height: `${(lastYear[idx] / maxValue) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              />
              {/* This Year */}
              <motion.div
                className="w-2/5 bg-gradient-to-t from-purple-600 to-violet-500 rounded-t-sm"
                initial={prefersReducedMotion ? { height: `${(value / maxValue) * 100}%` } : { height: 0 }}
                whileInView={{ height: `${(value / maxValue) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 + 0.1 }}
              />
            </div>
            <span className="text-xs text-gray-500">{labels[idx]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// District Row Component with enhanced styling
const DistrictRow: React.FC<{
  district: typeof governmentStats.districtWiseData[0];
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}> = ({ district, index, onToggle }) => {
  const { ref, isVisible } = useIntersectionObserver({ triggerOnce: true, delay: index * 50 });

  const getStatusColor = (rate: number) => {
    if (rate >= 70) return { bg: 'bg-emerald-500', text: 'text-emerald-700', light: 'bg-emerald-100' };
    if (rate >= 50) return { bg: 'bg-amber-500', text: 'text-amber-700', light: 'bg-amber-100' };
    return { bg: 'bg-red-500', text: 'text-red-700', light: 'bg-red-100' };
  };

  const status = getStatusColor(district.completionRate);

  return (
    <motion.tr
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      className="group hover:bg-gradient-to-r hover:from-purple-50/50 hover:to-violet-50/50 transition-all duration-300 cursor-pointer"
      onClick={onToggle}
    >
      <td className="py-4 px-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-100 to-violet-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <MapPin className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <span className="font-semibold text-gray-800">{district.district}</span>
            <div className="text-xs text-gray-400">Region</div>
          </div>
        </div>
      </td>
      <td className="py-4 px-6 text-right">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-50">
          <Users className="w-4 h-4 text-purple-500" />
          <span className="font-semibold text-gray-700">{district.shgsCount}</span>
        </div>
      </td>
      <td className="py-4 px-6 text-right">
        <span className="font-semibold text-gray-700">{district.womenCount.toLocaleString()}</span>
      </td>
      <td className="py-4 px-6">
        <div className="flex items-center justify-end gap-3">
          <div className="w-24 h-3 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className={`h-full ${status.bg}`}
              initial={{ width: 0 }}
              animate={isVisible ? { width: `${district.completionRate}%` } : { width: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
          <span className={`text-sm font-semibold px-2 py-1 rounded-lg ${status.light} ${status.text}`}>
            {district.completionRate}%
          </span>
        </div>
      </td>
      <td className="py-4 px-6 text-right">
        <motion.div
          whileHover={{ x: 5 }}
          className="inline-flex items-center text-gray-400 group-hover:text-purple-500 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.div>
      </td>
    </motion.tr>
  );
};

// Trend Line Visualization
const TrendLine: React.FC<{ data: number[]; color: string }> = ({ data, color }) => {
  const { ref, isVisible } = useIntersectionObserver({ triggerOnce: true });
  const maxValue = Math.max(...data);
  const minValue = Math.min(...data);
  const range = maxValue - minValue;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = 100 - ((value - minValue) / range) * 80 - 10;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div ref={ref} className="h-16 relative">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
        <motion.polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isVisible ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
};

export const GovernmentDashboard: React.FC = () => {
  const { language } = useApp();
  const [activeView, setActiveView] = useState<'overview' | 'districts' | 'reports'>('overview');
  const [expandedDistrict, setExpandedDistrict] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Calculated metrics
  const metrics = [
    {
      icon: Users,
      label: getTranslation('totalSHGs', language),
      value: governmentStats.totalSHGsOnboarded,
      subtext: 'Across all districts',
      gradient: 'from-purple-500 to-violet-600',
      trend: 12
    },
    {
      icon: Award,
      label: getTranslation('womenTrained', language),
      value: governmentStats.totalWomenTrained,
      subtext: 'Since program launch',
      gradient: 'from-emerald-500 to-teal-600',
      trend: 23
    },
    {
      icon: Globe,
      label: getTranslation('programReach', language),
      value: governmentStats.programReach,
      suffix: '%',
      subtext: 'Of target districts',
      gradient: 'from-blue-500 to-indigo-600',
      trend: 8
    },
    {
      icon: TrendingUp,
      label: getTranslation('literacyIndex', language),
      value: governmentStats.literacyImprovementIndex,
      subtext: 'Average improvement score',
      gradient: 'from-amber-500 to-orange-600',
      trend: 5
    }
  ];

  const monthlyEnrollment = {
    thisYear: [120, 180, 250, 320, 280, 350, 420, 380, 450, 520, 580, 640],
    lastYear: [80, 120, 180, 220, 200, 280, 320, 290, 350, 410, 450, 520],
    labels: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
  };

  const trendData = [45, 52, 48, 61, 55, 67, 72, 65, 78, 82, 85, 89];

  const courseDistribution = [
    { label: 'Completed', value: 65, color: '#10b981' },
    { label: 'In Progress', value: 25, color: '#8b5cf6' },
    { label: 'Not Started', value: 10, color: '#e5e7eb' },
  ];

  return (
    <>
      <SkipNavigation mainContentId="government-dashboard" />
      <OfflineIndicator />
      <KeyboardShortcuts />

      <div className="min-h-screen bg-gray-50 relative overflow-x-hidden">
        {/* Animated Background */}
        <AnimatedBackground variant="government" showBlobs={!prefersReducedMotion} blurIntensity="low" />

        {/* Header */}
        <DashboardHeader
          icon={Building2}
          iconGradient="from-purple-500 to-violet-600"
          showSettings
        />

        <main id="government-dashboard" className="relative z-10 pb-20" role="main">
          {/* Hero Section */}
          <section className="py-8 px-4 sm:px-6 lg:px-8" aria-label="Dashboard Overview">
            <div className="max-w-7xl mx-auto">
              {/* Title */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-violet-100 text-purple-700 text-sm font-medium mb-4">
                  <Sparkles className="w-4 h-4" />
                  <span>Executive Dashboard</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                  Program Overview
                </h1>
                <p className="text-gray-500 text-lg">
                  Financial Literacy Initiative - Real-time Impact Metrics
                </p>
              </motion.div>

              {/* Stats Grid using shared StatCard */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
                {metrics.map((metric, index) => (
                  <StatCard
                    key={metric.label}
                    icon={metric.icon}
                    label={metric.label}
                    value={metric.value}
                    suffix={metric.suffix}
                    gradient={metric.gradient}
                    trend={metric.trend}
                    delay={index * 0.1}
                  />
                ))}
              </div>

              {/* View Tabs */}
              <div className="flex gap-2 bg-white rounded-xl p-1.5 shadow-sm border border-gray-100 w-fit mb-8">
                {(['overview', 'districts', 'reports'] as const).map((view) => (
                  <button
                    key={view}
                    onClick={() => setActiveView(view)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${activeView === view
                      ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-lg shadow-purple-500/25'
                      : 'text-gray-600 hover:bg-gray-100'
                      }`}
                  >
                    {view.charAt(0).toUpperCase() + view.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Content based on active view */}
          <AnimatePresence mode="wait">
            {activeView === 'overview' && (
              <motion.section
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="px-4 sm:px-6 lg:px-8"
              >
                <div className="max-w-7xl mx-auto space-y-6">
                  {/* Charts Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* District Heatmap */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg shadow-gray-100/50 border border-gray-100"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white shadow-lg">
                          <Layers className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-800">District Performance Heatmap</h3>
                          <p className="text-sm text-gray-500">Completion rates by district</p>
                        </div>
                      </div>
                      <DistrictHeatmap data={governmentStats.districtWiseData} />
                    </motion.div>

                    {/* Course Distribution */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100/50 border border-gray-100"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg">
                          <PieChart className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-800">Course Distribution</h3>
                          <p className="text-sm text-gray-500">Overall status</p>
                        </div>
                      </div>
                      <div className="flex justify-center">
                        <DonutChart
                          data={courseDistribution}
                          centerLabel="Total"
                          centerValue="65%"
                        />
                      </div>
                    </motion.div>
                  </div>

                  {/* YoY Comparison */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100/50 border border-gray-100"
                    >
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white shadow-lg">
                            <BarChart3 className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-800">Monthly Enrollment</h3>
                            <p className="text-sm text-gray-500">Year over year comparison</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium">
                          <ArrowUp className="w-3 h-3" />
                          23%
                        </div>
                      </div>
                      <ComparisonBarChart
                        thisYear={monthlyEnrollment.thisYear}
                        lastYear={monthlyEnrollment.lastYear}
                        labels={monthlyEnrollment.labels}
                      />
                    </motion.div>

                    {/* Trend Line */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100/50 border border-gray-100"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
                          <TrendingUp className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-800">Program Reach Trend</h3>
                          <p className="text-sm text-gray-500">12-month trajectory</p>
                        </div>
                      </div>
                      <TrendLine data={trendData} color="#8b5cf6" />
                      <div className="mt-4 flex items-center justify-between text-sm">
                        <span className="text-gray-500">Jan 2026</span>
                        <span className="font-bold text-purple-600">{trendData[trendData.length - 1]}% reach</span>
                        <span className="text-gray-500">Dec 2026</span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Program Highlights */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100/50 border border-gray-100"
                  >
                    <SectionHeader
                      title="Program Highlights"
                      subtitle="Key achievements and milestones"
                      icon={Award}
                      iconGradient="from-amber-500 to-orange-500"
                      animate={false}
                    />
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                      {[
                        { label: 'Women empowered', value: '15,234', icon: Users, color: 'from-purple-500 to-violet-500' },
                        { label: 'Active SHGs', value: '1,247', icon: Target, color: 'from-emerald-500 to-teal-500' },
                        { label: 'Courses completed', value: '8,456', icon: Award, color: 'from-amber-500 to-orange-500' },
                        { label: 'Avg rating', value: '4.6/5', icon: Activity, color: 'from-blue-500 to-indigo-500' },
                      ].map((item, index) => (
                        <motion.div
                          key={item.label}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                          className="p-4 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-md transition-all"
                        >
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-3`}>
                            <item.icon className="w-5 h-5" />
                          </div>
                          <div className="text-2xl font-bold text-gray-800">{item.value}</div>
                          <div className="text-sm text-gray-500">{item.label}</div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.section>
            )}

            {activeView === 'districts' && (
              <motion.section
                key="districts"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="px-4 sm:px-6 lg:px-8"
              >
                <div className="max-w-7xl mx-auto">
                  <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                    {/* Header */}
                    <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
                            <MapPin className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-800">District-wise Performance</h3>
                            <p className="text-sm text-gray-500">{governmentStats.districtWiseData.length} districts active</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" aria-label="Filter data">
                            <Filter className="w-5 h-5 text-gray-500" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" aria-label="Download report">
                            <Download className="w-5 h-5 text-gray-500" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Legend */}
                    <div className="p-4 bg-gray-50/50 flex items-center gap-6 text-sm flex-wrap">
                      <span className="text-gray-600 font-medium">Completion Rate:</span>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-emerald-500" />
                        <span className="text-gray-600">≥70%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-amber-500" />
                        <span className="text-gray-600">50-69%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <span className="text-gray-600">&lt;50%</span>
                      </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50/80">
                          <tr>
                            <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">
                              {getTranslation('district', language)}
                            </th>
                            <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">
                              SHGs
                            </th>
                            <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">
                              Women
                            </th>
                            <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">
                              Completion
                            </th>
                            <th className="py-4 px-6"></th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {governmentStats.districtWiseData.map((district, index) => (
                            <DistrictRow
                              key={district.district}
                              district={district}
                              index={index}
                              isExpanded={expandedDistrict === district.district}
                              onToggle={() => setExpandedDistrict(
                                expandedDistrict === district.district ? null : district.district
                              )}
                            />
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </motion.section>
            )}

            {activeView === 'reports' && (
              <motion.section
                key="reports"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="px-4 sm:px-6 lg:px-8"
              >
                <div className="max-w-4xl mx-auto">
                  <SectionHeader
                    title="Reports & Downloads"
                    subtitle="Generate and download program reports"
                    icon={FileText}
                    iconGradient="from-purple-500 to-violet-600"
                    animate={false}
                  />
                  <div className="mt-8 grid gap-4">
                    {[
                      { title: 'Monthly Progress Report', type: 'PDF', size: '2.4 MB', date: 'Jan 2026' },
                      { title: 'District-wise Analysis', type: 'Excel', size: '1.8 MB', date: 'Jan 2026' },
                      { title: 'Quarterly Impact Assessment', type: 'PDF', size: '5.2 MB', date: 'Q4 2025' },
                      { title: 'Financial Summary', type: 'PDF', size: '890 KB', date: 'Jan 2026' },
                    ].map((report, index) => (
                      <motion.div
                        key={report.title}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-5 bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-lg transition-shadow group cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-violet-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <FileText className="w-6 h-6 text-purple-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">{report.title}</h4>
                            <p className="text-sm text-gray-500">
                              {report.type} • {report.size} • {report.date}
                            </p>
                          </div>
                        </div>
                        <button className="p-3 rounded-xl bg-purple-50 text-purple-600 hover:bg-purple-100 transition-colors">
                          <Download className="w-5 h-5" />
                        </button>
                      </motion.div>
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
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-600 p-8 md:p-12 text-white"
                style={{ boxShadow: '0 25px 80px -12px rgba(139, 92, 246, 0.4)' }}
              >
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
                </div>

                <div className="relative z-10 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                    className="w-20 h-20 mx-auto rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6"
                  >
                    <TrendingUp className="w-10 h-10" />
                  </motion.div>

                  <h3 className="text-2xl md:text-3xl font-bold mb-4">
                    Transforming Lives Across India
                  </h3>
                  <p className="text-purple-100 text-lg max-w-2xl mx-auto mb-8">
                    The Financial Literacy Program has reached <strong>89%</strong> of target districts,
                    empowering over <strong>15,000 women</strong> with essential financial skills.
                  </p>

                  <div className="flex flex-wrap justify-center gap-8">
                    <div className="text-center">
                      <div className="text-4xl font-bold mb-1">₹2.5Cr</div>
                      <div className="text-sm text-purple-200">Collective Savings</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold mb-1">847</div>
                      <div className="text-sm text-purple-200">New Enterprises</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold mb-1">94%</div>
                      <div className="text-sm text-purple-200">Positive Feedback</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* Disclaimer */}
        <div className="fixed bottom-0 left-0 right-0 z-40">
          <DisclaimerBanner variant="footer" />
        </div>
      </div>
    </>
  );
};

export default GovernmentDashboard;
