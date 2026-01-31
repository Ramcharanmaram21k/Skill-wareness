import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppProvider, useApp } from '@/context/AppContext';
import { LanguageSelection } from '@/components/auth/LanguageSelection';
import { Onboarding } from '@/components/auth/Onboarding';
import { StudentDashboard } from '@/components/dashboard/StudentDashboard';
import { FacilitatorDashboard } from '@/components/dashboard/FacilitatorDashboard';
import { GovernmentDashboard } from '@/components/dashboard/GovernmentDashboard';
import { CoursePlayer } from '@/components/course/CoursePlayer';
import './App.css';

const AppContent: React.FC = () => {
  const { currentStep, userType } = useApp();

  const renderContent = () => {
    switch (currentStep) {
      case 'language':
        return <LanguageSelection />;
      case 'onboarding':
        return <Onboarding />;
      case 'dashboard':
        if (userType === 'facilitator') {
          return <FacilitatorDashboard />;
        }
        if (userType === 'government') {
          return <GovernmentDashboard />;
        }
        return <StudentDashboard />;
      case 'course':
        return <CoursePlayer />;
      default:
        return <LanguageSelection />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentStep}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="min-h-screen"
      >
        {renderContent()}
      </motion.div>
    </AnimatePresence>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
