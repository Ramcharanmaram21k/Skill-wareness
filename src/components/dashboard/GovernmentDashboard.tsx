import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, MapPin, TrendingUp, BarChart3, LogOut, Award, Building2, Globe, Target, Activity, ArrowUpRight, ArrowDownRight, ChevronRight, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getTranslation, governmentStats } from '@/data/courses';
import { DisclaimerBanner } from '@/components/ui/DisclaimerBanner';

/**
 * Premium Government Dashboard
 * Features:
 * - Executive summary cards with animated counters
 * - Interactive district data visualization
 * - Beautiful data tables with hover effects
 * - Trend indicators and charts
 * - Progress animations
 */

// Animated counter hook
const useCounter = (
  end: number,
  duration: number = 2500,
  start: number = 0,
  delay: number = 0
) => {
  const [count, setCount] = useState(start);
  const [isStarted, setIsStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setIsStarted(true), delay);
    return () => clearTimeout(startTimer);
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

// Metric Card Component
interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  subtext?: string;
  color: string;
  gradient: string;
  trend?: { value: number; isPositive: boolean };
  delay: number;
}

const MetricCard: React.FC<MetricCardProps> = ({
  icon, label, value, subtext, gradient, trend, delay
}) => {
  const animatedValue = useCounter(
    typeof value === 'number' ? value : 0,
    2500,
    0,
    delay * 1000
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative group"
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
        style={{ background: gradient }}
      />
      <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ background: gradient }}
        />

        {/* Icon */}
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-500`}
          style={{ background: gradient }}
        >
          <div className="text-white">{icon}</div>
        </div>

        {/* Label */}
        <p className="text-gray-500 text-sm font-medium mb-2">{label}</p>

        {/* Value */}
        <div className="flex items-end gap-3 mb-2">
          <p className="text-4xl font-bold text-gray-800">
            {typeof value === 'number' ? animatedValue.toLocaleString() : value}
          </p>

          {/* Trend indicator */}
          {trend && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.5 }}
              className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${trend.isPositive
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-red-100 text-red-700'
                }`}
            >
              {trend.isPositive ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {trend.value}%
            </motion.div>
          )}
        </div>

        {/* Subtext */}
        {subtext && <p className="text-xs text-gray-400">{subtext}</p>}
      </div>
    </motion.div>
  );
};

// District Row Component with animations
const DistrictRow: React.FC<{
  district: typeof governmentStats.districtWiseData[0];
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}> = ({ district, index, onToggle }) => {
  const getStatusColor = (rate: number) => {
    if (rate >= 70) return { bg: 'bg-emerald-500', text: 'text-emerald-700', light: 'bg-emerald-100' };
    if (rate >= 50) return { bg: 'bg-amber-500', text: 'text-amber-700', light: 'bg-amber-100' };
    return { bg: 'bg-red-500', text: 'text-red-700', light: 'bg-red-100' };
  };

  const status = getStatusColor(district.completionRate);

  return (
    <motion.tr
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 + index * 0.05 }}
      className="group hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/50 transition-all duration-300 cursor-pointer"
      onClick={onToggle}
    >
      <td className="py-4 px-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <MapPin className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <span className="font-semibold text-gray-800">{district.district}</span>
            <div className="text-xs text-gray-400">Region</div>
          </div>
        </div>
      </td>
      <td className="py-4 px-6 text-right">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50">
          <Users className="w-4 h-4 text-blue-500" />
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
              animate={{ width: `${district.completionRate}%` }}
              transition={{ delay: 0.7 + index * 0.05, duration: 0.8, ease: "easeOut" }}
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
          className="inline-flex items-center text-gray-400 group-hover:text-blue-500 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.div>
      </td>
    </motion.tr>
  );
};

// Bar Chart Component
const BarChart: React.FC<{ data: number[]; labels: string[] }> = ({ data, labels }) => {
  const maxValue = Math.max(...data);

  return (
    <div className="h-56 flex items-end justify-around gap-2 px-2">
      {data.map((value, idx) => (
        <div key={idx} className="flex flex-col items-center gap-2 flex-1">
          <motion.div
            className="w-full rounded-t-lg relative overflow-hidden"
            style={{
              background: `linear-gradient(180deg, #3b82f6 0%, #8b5cf6 100%)`
            }}
            initial={{ height: 0 }}
            whileInView={{ height: `${(value / maxValue) * 180}px` }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 + idx * 0.05, duration: 0.6, ease: "easeOut" }}
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ delay: 1.5 + idx * 0.05, duration: 1, repeat: Infinity, repeatDelay: 5 }}
            />
          </motion.div>
          <span className="text-xs text-gray-500 font-medium">{labels[idx]}</span>
        </div>
      ))}
    </div>
  );
};

export const GovernmentDashboard: React.FC = () => {
  const { language, user, setCurrentStep } = useApp();
  const [expandedDistrict, setExpandedDistrict] = useState<string | null>(null);

  const metrics = [
    {
      icon: <Users className="w-7 h-7" />,
      label: getTranslation('totalSHGs', language),
      value: governmentStats.totalSHGsOnboarded,
      subtext: 'Across all districts',
      color: 'from-blue-500 to-indigo-600',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #4f46e5 100%)',
      trend: { value: 12, isPositive: true }
    },
    {
      icon: <Award className="w-7 h-7" />,
      label: getTranslation('womenTrained', language),
      value: governmentStats.totalWomenTrained,
      subtext: 'Since program launch',
      color: 'from-emerald-500 to-teal-600',
      gradient: 'linear-gradient(135deg, #10b981 0%, #0d9488 100%)',
      trend: { value: 23, isPositive: true }
    },
    {
      icon: <Globe className="w-7 h-7" />,
      label: getTranslation('programReach', language),
      value: `${governmentStats.programReach}%`,
      subtext: 'Of target districts',
      color: 'from-purple-500 to-violet-600',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      trend: { value: 8, isPositive: true }
    },
    {
      icon: <TrendingUp className="w-7 h-7" />,
      label: getTranslation('literacyIndex', language),
      value: governmentStats.literacyImprovementIndex,
      subtext: 'Average improvement score',
      color: 'from-amber-500 to-orange-600',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
      trend: { value: 5, isPositive: true }
    }
  ];

  const monthlyData = [120, 180, 250, 320, 280, 350, 420, 380, 450, 520, 580, 640];
  const monthLabels = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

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
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-lg shadow-purple-500/25"
            >
              <Building2 className="w-6 h-6 text-white" />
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
                {user?.name} - {getTranslation('government', language)}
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

        {/* Key Metrics */}
        <section className="mb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <MetricCard
                key={metric.label}
                {...metric}
                delay={index * 0.1}
              />
            ))}
          </div>
        </section>

        {/* District-wise Data */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-10"
        >
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">District-wise Performance</h3>
                    <p className="text-sm text-gray-500">{governmentStats.districtWiseData.length} districts active</p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-4 text-sm">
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
                    <th className="py-4 px-6 text-sm font-semibold text-gray-600">
                    </th>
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
        </motion.section>

        {/* Charts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {/* Monthly Trends */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Monthly Enrollment</h3>
                <p className="text-sm text-gray-500">New learners per month</p>
              </div>
            </div>
            <BarChart data={monthlyData} labels={monthLabels} />
          </motion.div>

          {/* Program Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Program Highlights</h3>
                <p className="text-sm text-gray-500">Key achievements</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { label: 'Women empowered with financial knowledge', value: '15,234', icon: Users, color: 'from-blue-500 to-indigo-500' },
                { label: 'SHGs actively participating', value: '1,247', icon: Target, color: 'from-emerald-500 to-teal-500' },
                { label: 'Courses completed', value: '8,456', icon: Award, color: 'from-amber-500 to-orange-500' },
                { label: 'Average course rating', value: '4.6/5', icon: Activity, color: 'from-purple-500 to-pink-500' },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-gray-50 to-white border border-gray-100 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm text-gray-600">{item.label}</span>
                  </div>
                  <span className="font-bold text-gray-800 text-lg">{item.value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Impact Summary */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 p-8 md:p-12 text-white"
          style={{
            boxShadow: '0 25px 80px -12px rgba(79, 70, 229, 0.4)'
          }}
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
        </motion.section>
      </main>

      {/* Footer Disclaimer */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <DisclaimerBanner variant="footer" />
      </div>
    </div>
  );
};
