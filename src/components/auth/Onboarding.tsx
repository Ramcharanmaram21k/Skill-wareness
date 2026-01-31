import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, UserCircle, Building2, ArrowRight, ArrowLeft, User, Shield, Sparkles, CheckCircle2, Heart } from 'lucide-react';
import type { UserType } from '@/types';
import { useApp } from '@/context/AppContext';
import { getTranslation } from '@/data/courses';
import { DisclaimerBanner } from '@/components/ui/DisclaimerBanner';

/**
 * Premium Onboarding Component
 * Features:
 * - Smooth step transitions
 * - Glassmorphism design
 * - Animated role cards with hover effects
 * - Trust-building elements
 * - Progressive form with visual feedback
 */

interface UserTypeOption {
  type: UserType;
  icon: React.ReactNode;
  color: string;
  gradient: string;
  description: string;
  features: string[];
}

export const Onboarding: React.FC = () => {
  const { language, setUser, setUserType, setIsAuthenticated, setCurrentStep } = useApp();
  const [step, setStep] = useState<'role' | 'details'>('role');
  const [selectedRole, setSelectedRole] = useState<UserType | null>(null);
  const [name, setName] = useState('');
  const [groupId, setGroupId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const userTypes: UserTypeOption[] = [
    {
      type: 'learner',
      icon: <Users className="w-10 h-10" />,
      color: 'from-blue-500 to-indigo-600',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #4f46e5 100%)',
      description: 'Learn financial literacy at your own pace',
      features: ['Interactive courses', 'Track progress', 'Earn certificates']
    },
    {
      type: 'facilitator',
      icon: <UserCircle className="w-10 h-10" />,
      color: 'from-emerald-500 to-teal-600',
      gradient: 'linear-gradient(135deg, #10b981 0%, #0d9488 100%)',
      description: 'Guide and support SHG members',
      features: ['Manage groups', 'Monitor progress', 'Support learners']
    },
    {
      type: 'government',
      icon: <Building2 className="w-10 h-10" />,
      color: 'from-purple-500 to-violet-600',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      description: 'Monitor program impact across districts',
      features: ['Analytics dashboard', 'District reports', 'Impact metrics']
    }
  ];

  const handleRoleSelect = (type: UserType) => {
    setSelectedRole(type);
    setUserType(type);
    setTimeout(() => setStep('details'), 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setIsSubmitting(true);

      // Simulate a brief loading state for smooth transition
      await new Promise(resolve => setTimeout(resolve, 800));

      setUser({
        id: `user_${Date.now()}`,
        name: name.trim(),
        groupId: groupId.trim() || undefined,
        type: selectedRole!,
        language
      });
      setIsAuthenticated(true);
      setCurrentStep('dashboard');
    }
  };

  const handleBack = () => {
    if (step === 'details') {
      setStep('role');
      setSelectedRole(null);
    } else {
      setCurrentStep('language');
    }
  };

  const selectedUserType = userTypes.find(u => u.type === selectedRole);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="blob-bg">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-4 sm:p-6">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={handleBack}
            className="group flex items-center gap-3 text-gray-600 hover:text-gray-800 transition-all duration-300 px-4 py-2 rounded-xl hover:bg-white/50 backdrop-blur-sm"
          >
            <motion.div
              whileHover={{ x: -4 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.div>
            <span className="font-medium">{getTranslation('previous', language)}</span>
          </motion.button>
        </header>

        {/* Content Area */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
          <AnimatePresence mode="wait">
            {step === 'role' ? (
              /* Role Selection Step */
              <motion.div
                key="role"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-4xl"
              >
                {/* Section Header */}
                <div className="text-center mb-12">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 text-sm font-medium mb-6"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Step 1 of 2</span>
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4"
                  >
                    {getTranslation('selectRole', language)}
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-600 text-lg"
                  >
                    Select how you'll be using this platform
                  </motion.p>
                </div>

                {/* Role Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {userTypes.map((userType, index) => (
                    <motion.button
                      key={userType.type}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                      onClick={() => handleRoleSelect(userType.type)}
                      className="group relative p-8 bg-white/90 backdrop-blur-sm rounded-3xl border border-gray-200 hover:border-transparent transition-all duration-500 text-left overflow-hidden"
                      style={{
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)'
                      }}
                      whileHover={{
                        scale: 1.03,
                        y: -8,
                        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.12)'
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Hover gradient overlay */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                        style={{ background: userType.gradient }}
                      />

                      {/* Content */}
                      <div className="relative z-10">
                        {/* Icon */}
                        <div
                          className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 bg-gradient-to-br ${userType.color} text-white group-hover:bg-white/20 group-hover:scale-110`}
                        >
                          {userType.icon}
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-500 mb-2 capitalize">
                          {getTranslation(userType.type, language)}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-600 group-hover:text-white/90 transition-colors duration-500 text-sm mb-6">
                          {userType.description}
                        </p>

                        {/* Features list */}
                        <ul className="space-y-2">
                          {userType.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-gray-500 group-hover:text-white/80 transition-colors duration-500">
                              <CheckCircle2 className="w-4 h-4 text-green-500 group-hover:text-white" />
                              {feature}
                            </li>
                          ))}
                        </ul>

                        {/* Arrow indicator */}
                        <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                          <ArrowRight className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* Details Entry Step */
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-lg"
              >
                {/* Section Header */}
                <div className="text-center mb-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 text-sm font-medium mb-6"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Step 2 of 2</span>
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4"
                  >
                    {getTranslation('enterDetails', language)}
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-600 text-lg"
                  >
                    {getTranslation('welcome', language)} - Let's get you started
                  </motion.p>
                </div>

                {/* Selected Role Badge */}
                {selectedUserType && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center justify-center gap-3 mb-8 p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${selectedUserType.color} text-white`}
                    >
                      {selectedUserType.icon}
                    </div>
                    <span className="font-medium text-gray-800 capitalize">
                      {getTranslation(selectedUserType.type, language)}
                    </span>
                  </motion.div>
                )}

                {/* Form */}
                <motion.form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {/* Name Input */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="premium-card p-6"
                  >
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      {getTranslation('name', language)} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={getTranslation('name', language)}
                        className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all bg-white/80 backdrop-blur-sm text-lg"
                        required
                        autoFocus
                      />
                    </div>
                  </motion.div>

                  {/* Group ID Input */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="premium-card p-6"
                  >
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      {getTranslation('groupId', language)} <span className="text-gray-400 text-xs">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={groupId}
                      onChange={(e) => setGroupId(e.target.value)}
                      placeholder={getTranslation('groupId', language)}
                      className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all bg-white/80 backdrop-blur-sm text-lg"
                    />
                  </motion.div>

                  {/* Trust Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-emerald-800 mb-1">Your Privacy is Protected</h4>
                      <p className="text-sm text-emerald-700">
                        We only ask for your name and Group ID. No bank details, Aadhaar, or PAN required.
                      </p>
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    type="submit"
                    disabled={!name.trim() || isSubmitting}
                    className={`
                      relative w-full py-5 rounded-2xl font-bold text-lg
                      transition-all duration-300 flex items-center justify-center gap-3
                      ${name.trim() && !isSubmitting
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-xl hover:shadow-blue-500/25 hover:-translate-y-1'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }
                    `}
                    whileHover={name.trim() && !isSubmitting ? { scale: 1.02 } : {}}
                    whileTap={name.trim() && !isSubmitting ? { scale: 0.98 } : {}}
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          className="w-6 h-6 border-3 border-white border-t-transparent rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        <span>Starting your journey...</span>
                      </>
                    ) : (
                      <>
                        <span>{getTranslation('continue', language)}</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="relative z-10 mt-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex items-center justify-center gap-2 py-4 text-gray-500"
          >
            <Heart className="w-4 h-4 text-red-500" />
            <span className="text-sm">Made for communities across India</span>
          </motion.div>
          <DisclaimerBanner variant="footer" />
        </footer>
      </div>
    </div>
  );
};
