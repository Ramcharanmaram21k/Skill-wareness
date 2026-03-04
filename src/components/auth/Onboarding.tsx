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
 * - Welcome celebration on completion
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
  const [step, setStep] = useState<'role' | 'details' | 'welcome'>('role');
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
      
      // Show welcome celebration before dashboard
      setIsSubmitting(false);
      setStep('welcome');
      
      // Auto-transition to dashboard after celebration
      setTimeout(() => {
        setCurrentStep('dashboard');
      }, 3000);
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
            {step === 'welcome' ? (
              /* Welcome Celebration */
              <motion.div
                key="welcome"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  className="text-8xl mb-8"
                >
                  🎉
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl sm:text-5xl font-black text-gray-900 mb-4"
                >
                  Welcome, {name}!
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl text-gray-600 mb-6"
                >
                  Your learning journey begins now...
                </motion.p>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 3 }}
                  className="h-1.5 w-64 mx-auto bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full"
                  style={{ transformOrigin: 'left' }}
                />
              </motion.div>
            ) : step === 'role' ? (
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
                      className="group relative p-7 sm:p-8 bg-white/95 backdrop-blur-sm rounded-3xl border-2 border-gray-200 hover:border-transparent transition-all duration-500 text-left overflow-hidden focus-ring min-h-[280px]"
                      style={{
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)'
                      }}
                      whileHover={{
                        scale: 1.02,
                        y: -6,
                        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)'
                      }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      aria-label={`Select ${userType.type} role: ${userType.description}`}
                    >
                      {/* Hover gradient overlay */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                        style={{ background: userType.gradient }}
                      />

                      {/* Content */}
                      <div className="relative z-10 flex flex-col h-full">
                        {/* Icon */}
                        <div
                          className={`w-16 h-16 sm:w-18 sm:h-18 rounded-2xl flex items-center justify-center mb-5 transition-all duration-500 bg-gradient-to-br ${userType.color} text-white group-hover:bg-white/20 group-hover:scale-110 shadow-lg ring-2 ring-white/50`}
                          aria-hidden="true"
                        >
                          {userType.icon}
                        </div>

                        {/* Title */}
                        <h3 className="text-xl sm:text-2xl font-black text-gray-900 group-hover:text-white transition-colors duration-500 mb-2 capitalize leading-tight">
                          {getTranslation(userType.type, language)}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-600 group-hover:text-white/90 transition-colors duration-500 text-sm sm:text-base mb-5 leading-relaxed">
                          {userType.description}
                        </p>

                        {/* Features list */}
                        <ul className="space-y-2.5 flex-1">
                          {userType.features.map((feature, idx) => (
                            <motion.li 
                              key={idx} 
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.5 + idx * 0.1 }}
                              className="flex items-start gap-2.5 text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-500"
                            >
                              <CheckCircle2 className="w-5 h-5 text-emerald-500 group-hover:text-white flex-shrink-0 mt-0.5" aria-hidden="true" />
                              <span className="font-medium">{feature}</span>
                            </motion.li>
                          ))}
                        </ul>

                        {/* Arrow indicator */}
                        <motion.div 
                          className="absolute top-6 right-6 sm:top-8 sm:right-8 opacity-0 group-hover:opacity-100 transition-all duration-300"
                          initial={{ x: 10 }}
                          whileHover={{ x: 0 }}
                        >
                          <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 text-white drop-shadow-lg" aria-hidden="true" />
                        </motion.div>

                        {/* Select indicator */}
                        <div className="mt-4 pt-4 border-t border-gray-200 group-hover:border-white/30 transition-colors duration-500">
                          <span className="text-xs font-semibold text-gray-500 group-hover:text-white/80 uppercase tracking-wider">
                            Click to Select
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* Details Entry Step - Unified Card Design */
              <motion.div
                key="details"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-md"
              >
                {/* Single Unified Premium Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative overflow-hidden"
                >
                  {/* Subtle glow effect behind card */}
                  <div
                    className="absolute inset-0 blur-3xl opacity-30"
                    style={{
                      background: selectedUserType
                        ? selectedUserType.gradient
                        : 'linear-gradient(135deg, #3b82f6 0%, #4f46e5 100%)'
                    }}
                  />

                  {/* Main Card Container */}
                  <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl border border-white/60 shadow-2xl shadow-gray-200/50">
                    {/* Top gradient accent line */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
                      style={{
                        background: selectedUserType
                          ? selectedUserType.gradient
                          : 'linear-gradient(135deg, #3b82f6 0%, #4f46e5 100%)'
                      }}
                    />

                    {/* Card Content */}
                    <div className="p-8 sm:p-10">
                      {/* Step Indicator */}
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex justify-center mb-6"
                      >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100">
                          <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                          <span className="text-xs font-semibold text-blue-600 tracking-wide">
                            STEP 2 OF 2
                          </span>
                        </div>
                      </motion.div>

                      {/* Heading & Subtitle */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="text-center mb-6"
                      >
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                          {getTranslation('enterDetails', language)}
                        </h2>
                        <p className="text-gray-500 text-sm">
                          Just a few details to personalize your experience
                        </p>
                      </motion.div>

                      {/* Role Indicator Badge */}
                      {selectedUserType && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 }}
                          className="flex items-center justify-center gap-3 mb-8 py-3 px-4 rounded-2xl bg-gradient-to-r from-gray-50 to-gray-100/80 border border-gray-100"
                        >
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br ${selectedUserType.color} text-white shadow-md`}
                            style={{
                              boxShadow: `0 4px 12px ${selectedUserType.color.includes('blue')
                                ? 'rgba(59, 130, 246, 0.3)'
                                : selectedUserType.color.includes('emerald')
                                  ? 'rgba(16, 185, 129, 0.3)'
                                  : 'rgba(139, 92, 246, 0.3)'}`
                            }}
                          >
                            <span className="scale-75">{selectedUserType.icon}</span>
                          </div>
                          <span className="text-sm font-medium text-gray-700">
                            I am {selectedRole === 'learner' ? 'an' : 'a'}{' '}
                            <span className="font-semibold capitalize">
                              {selectedRole === 'learner' ? 'SHG Learner' : getTranslation(selectedUserType.type, language)}
                            </span>
                          </span>
                        </motion.div>
                      )}

                      {/* Form */}
                      <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name Input - Enhanced with validation */}
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.35 }}
                        >
                          <label
                            htmlFor="name-input"
                            className="block text-sm font-semibold text-gray-700 mb-2.5"
                          >
                            {getTranslation('name', language)}
                            <span className="text-red-500 ml-1" aria-label="required">*</span>
                          </label>
                          <div className="relative">
                            {/* Icon positioned with proper spacing */}
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
                              <User className="w-5 h-5 text-gray-400" aria-hidden="true" />
                            </div>
                            
                            {/* Input with generous left padding */}
                            <input
                              id="name-input"
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Enter your name"
                              className="w-full px-4 py-4 pl-14 pr-14 rounded-xl 
                                bg-gray-50/80 border-2 border-gray-200 
                                focus:bg-white focus:border-blue-600 
                                focus:outline-none focus:ring-0
                                transition-all duration-200 
                                text-gray-900 placeholder:text-gray-400
                                text-base font-medium min-h-[56px]"
                              required
                              autoFocus
                              autoComplete="name"
                              aria-required="true"
                              aria-describedby={name.trim() ? "name-success" : undefined}
                              style={{ paddingLeft: '3.5rem' }}
                            />
                            
                            {/* Success checkmark - perfectly centered */}
                            {name.trim().length >= 2 && (
                              <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                className="absolute right-4 top-[50%] translate-y-[-50%] w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg"
                                id="name-success"
                                role="status"
                                aria-label="Valid name entered"
                              >
                                <CheckCircle2 className="w-5 h-5 text-white" aria-hidden="true" />
                              </motion.div>
                            )}
                          </div>
                        </motion.div>

                        {/* Group ID Input */}
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          <label
                            htmlFor="group-id-input"
                            className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"
                          >
                            {getTranslation('groupId', language)}
                            <span className="text-xs text-gray-400 font-normal">(Optional)</span>
                          </label>
                          <input
                            id="group-id-input"
                            type="text"
                            value={groupId}
                            onChange={(e) => setGroupId(e.target.value)}
                            placeholder={`Enter your ${getTranslation('groupId', language)}`}
                            className="w-full px-4 py-3.5 rounded-xl bg-gray-50/80 border-2 border-gray-200 
                              focus:bg-white focus:border-blue-600 focus:outline-none focus:ring-0
                              transition-all duration-200 text-gray-800 placeholder:text-gray-400 min-h-[48px]"
                            aria-required="false"
                          />
                        </motion.div>

                        {/* Privacy Reassurance - Inline & Subtle */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.45 }}
                          className="flex items-start gap-3 py-4 px-4 rounded-xl bg-emerald-50/60 border border-emerald-100/80"
                        >
                          <Shield className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <p className="text-xs text-emerald-700 leading-relaxed">
                            <span className="font-medium">Your privacy is protected.</span>{' '}
                            We only need your name. No bank details, Aadhaar, or PAN required.
                          </p>
                        </motion.div>

                        {/* Continue CTA */}
                        <motion.button
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                          type="submit"
                          disabled={!name.trim() || isSubmitting}
                          className={`
                            relative w-full py-4 rounded-xl font-semibold text-base
                            transition-all duration-300 flex items-center justify-center gap-2.5
                            focus:outline-none focus:ring-4
                            ${name.trim() && !isSubmitting
                              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 focus:ring-blue-200'
                              : 'bg-gray-100 text-gray-400 cursor-not-allowed focus:ring-gray-100'
                            }
                          `}
                          whileHover={name.trim() && !isSubmitting ? { scale: 1.01 } : {}}
                          whileTap={name.trim() && !isSubmitting ? { scale: 0.99 } : {}}
                          aria-disabled={!name.trim() || isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <motion.div
                                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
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
                      </form>
                    </div>
                  </div>
                </motion.div>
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
