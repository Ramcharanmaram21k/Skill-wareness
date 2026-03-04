import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Language, UserType, User, Course, Progress } from '@/types';
import { courses as initialCourses } from '@/data/courses';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  userType: UserType | null;
  setUserType: (type: UserType | null) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (auth: boolean) => void;
  isLoading: boolean;
  currentStep: 'language' | 'onboarding' | 'dashboard' | 'course' | 'allCourses';
  setCurrentStep: (step: 'language' | 'onboarding' | 'dashboard' | 'course' | 'allCourses') => void;
  courses: Course[];
  updateCourseProgress: (courseId: string, moduleId: string) => void;
  getCourseProgress: (courseId: string) => number;
  currentCourse: Course | null;
  setCurrentCourse: (course: Course | null) => void;
  currentModuleIndex: number;
  setCurrentModuleIndex: (index: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize from localStorage immediately to prevent flash
  const getInitialLanguage = (): Language => {
    try {
      const saved = localStorage.getItem('language');
      return (saved && ['english', 'hindi', 'bengali', 'tamil'].includes(saved)) 
        ? (saved as Language) 
        : 'english';
    } catch {
      return 'english';
    }
  };

  const getInitialStep = (): 'language' | 'onboarding' | 'dashboard' | 'course' | 'allCourses' => {
    try {
      const saved = localStorage.getItem('currentStep');
      const hasUserType = localStorage.getItem('userType');
      
      // If we have a userType saved, default to dashboard instead of language
      if (hasUserType && saved && ['language', 'onboarding', 'dashboard', 'course', 'allCourses'].includes(saved)) {
        // Don't restore 'course' without context
        return saved === 'course' ? 'dashboard' : (saved as any);
      }
      
      return 'language';
    } catch {
      return 'language';
    }
  };

  const [language, setLanguage] = useState<Language>(getInitialLanguage());
  const [user, setUser] = useState<User | null>(null);
  const [userType, setUserType] = useState<UserType | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState<'language' | 'onboarding' | 'dashboard' | 'course' | 'allCourses'>(getInitialStep());
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [currentCourse, setCurrentCourse] = useState<Course | null>(null);
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [progressMap, setProgressMap] = useState<Record<string, Progress>>({});

  // FIX: Auth Persistence - Check localStorage on mount
  useEffect(() => {
    const restoreAuthState = () => {
      try {
        const savedUser = localStorage.getItem('user');
        const savedUserType = localStorage.getItem('userType');
        const savedIsAuthenticated = localStorage.getItem('isAuthenticated');

        console.log('🔍 Restoring auth state...', { 
          hasUser: !!savedUser, 
          userType: savedUserType,
          isAuthenticated: savedIsAuthenticated 
        });

        // Restore user data
        if (savedUser && savedUser !== 'null') {
          try {
            const parsedUser = JSON.parse(savedUser);
            setUser(parsedUser);
            console.log('✅ User restored:', parsedUser);
          } catch (e) {
            console.error('Failed to parse user:', e);
          }
        }

        // Restore userType
        if (savedUserType && savedUserType !== 'null' && ['learner', 'facilitator', 'government'].includes(savedUserType)) {
          setUserType(savedUserType as UserType);
          console.log('✅ UserType restored:', savedUserType);
        }
        
        // Restore authentication status
        if (savedIsAuthenticated === 'true') {
          setIsAuthenticated(true);
          console.log('✅ IsAuthenticated restored: true');
        }
        
        // Note: language and currentStep already initialized from localStorage in useState
        console.log('✅ Auth restoration complete');
      } catch (error) {
        console.error('❌ Error restoring auth state:', error);
        // Don't clear storage on error, just log it
      } finally {
        // Always set loading to false after checking
        console.log('✅ Setting isLoading to false');
        setIsLoading(false);
      }
    };

    // Restore immediately
    restoreAuthState();
  }, []);

  // Persist state changes to localStorage
  useEffect(() => {
    if (!isLoading) {
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      } else {
        localStorage.removeItem('user');
      }
    }
  }, [user, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      if (userType) {
        localStorage.setItem('userType', userType);
      } else {
        localStorage.removeItem('userType');
      }
    }
  }, [userType, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('language', language);
    }
  }, [language, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      // Don't persist 'course' step to localStorage since it requires currentCourse
      // Instead save 'dashboard' so we can recover properly
      const stepToSave = currentStep === 'course' ? 'dashboard' : currentStep;
      localStorage.setItem('currentStep', stepToSave);
    }
  }, [currentStep, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('isAuthenticated', isAuthenticated.toString());
    }
  }, [isAuthenticated, isLoading]);

  const updateCourseProgress = (courseId: string, moduleId: string) => {
    setProgressMap(prev => {
      const current = prev[courseId] || { courseId, completedModules: [], overallProgress: 0, lastAccessed: new Date() };
      if (!current.completedModules.includes(moduleId)) {
        const newCompleted = [...current.completedModules, moduleId];
        const course = courses.find(c => c.id === courseId);
        const totalModules = course?.modules.length || 1;
        return {
          ...prev,
          [courseId]: {
            ...current,
            completedModules: newCompleted,
            overallProgress: Math.round((newCompleted.length / totalModules) * 100),
            lastAccessed: new Date()
          }
        };
      }
      return prev;
    });

    setCourses(prev => prev.map(course => {
      if (course.id === courseId) {
        return {
          ...course,
          modules: course.modules.map(module => 
            module.id === moduleId ? { ...module, isCompleted: true } : module
          )
        };
      }
      return course;
    }));
  };

  const getCourseProgress = (courseId: string): number => {
    return progressMap[courseId]?.overallProgress || 0;
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        user,
        setUser,
        userType,
        setUserType,
        isAuthenticated,
        setIsAuthenticated,
        isLoading,
        currentStep,
        setCurrentStep,
        courses,
        updateCourseProgress,
        getCourseProgress,
        currentCourse,
        setCurrentCourse,
        currentModuleIndex,
        setCurrentModuleIndex
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
