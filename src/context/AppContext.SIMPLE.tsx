// SIMPLE VERSION WITHOUT LOCALSTORAGE - USE THIS IF ISSUES PERSIST
import React, { createContext, useContext, useState } from 'react';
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
  const [language, setLanguage] = useState<Language>('english');
  const [user, setUser] = useState<User | null>(null);
  const [userType, setUserType] = useState<UserType | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading] = useState(false); // Always false - no loading needed
  const [currentStep, setCurrentStep] = useState<'language' | 'onboarding' | 'dashboard' | 'course' | 'allCourses'>('language');
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [currentCourse, setCurrentCourse] = useState<Course | null>(null);
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [progressMap, setProgressMap] = useState<Record<string, Progress>>({});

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
