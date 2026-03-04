import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppProvider, useApp } from '@/context/AppContext';
import { LanguageSelection } from '@/components/auth/LanguageSelection';
import { Onboarding } from '@/components/auth/Onboarding';
import { StudentDashboard } from '@/components/dashboard/StudentDashboard';
import { FacilitatorDashboard } from '@/components/dashboard/FacilitatorDashboard';
import { GovernmentDashboard } from '@/components/dashboard/GovernmentDashboard';
import { CoursePlayer } from '@/components/course/CoursePlayer';
import { AllCourses } from '@/pages/AllCourses';
import './App.css';

const AppContent: React.FC = () => {
  const { currentStep, userType, isLoading, currentCourse, setCurrentStep } = useApp();
  const [validationComplete, setValidationComplete] = React.useState(false);

  // Debug: Log render state
  // console.log('AppContent render:', { isLoading, currentStep, userType, currentCourse });

  // FIX: Validate state consistency and redirect if invalid
  // Wait a bit after loading completes to ensure localStorage restoration is done
  React.useEffect(() => {
    if (isLoading) return;

    // Small delay to let userType restoration complete
    const timer = setTimeout(() => {
      // console.log('🔍 Validating state:', { currentStep, hasUserType: !!userType, hasCourse: !!currentCourse });

      // If on course page but no course selected, redirect to dashboard
      if (currentStep === 'course' && !currentCourse) {
        console.warn('⚠️ No course selected, redirecting to dashboard');
        setCurrentStep('dashboard');
        setValidationComplete(true);
        return;
      }

      // If on dashboard/allCourses but no userType, redirect to onboarding
      if ((currentStep === 'dashboard' || currentStep === 'allCourses') && !userType) {
        console.warn('⚠️ No userType found, redirecting to onboarding');
        setCurrentStep('onboarding');
        setValidationComplete(true);
        return;
      }

      // console.log('✅ State validation passed');
      setValidationComplete(true);
    }, 150); // Small delay to ensure restoration completes

    return () => clearTimeout(timer);
  }, [isLoading, currentStep, currentCourse, userType, setCurrentStep]);

  // FIX: Show loading screen while checking auth state
  if (isLoading) {
    // console.log('Showing loading screen...');
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full mx-auto mb-4"
          />
          <p className="text-white text-lg font-semibold">Loading...</p>
        </motion.div>
      </div>
    );
  }

  // console.log('Rendering content for step:', currentStep);

  const renderContent = () => {
    try {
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
        case 'allCourses':
          return <AllCourses />;
        case 'course':
          return <CoursePlayer />;
        default:
          // console.warn('Unknown step:', currentStep, 'Defaulting to LanguageSelection');
          return <LanguageSelection />;
      }
    } catch (error) {
      console.error('Error rendering content:', error);
      return (
        <div className="min-h-screen bg-red-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h1>
            <p className="text-gray-700 mb-4">The app encountered an error. Please try refreshing.</p>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Clear Data & Refresh
            </button>
          </div>
        </div>
      );
    }
  };

  // Simplified render without AnimatePresence to avoid blank screen
  const content = renderContent();
  
  if (!content) {
    console.error('renderContent returned null or undefined');
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Error Loading App</h1>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Reset & Reload
          </button>
        </div>
      </div>
    );
  }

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
        {content}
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
