// Types for Financial Literacy Platform

export type Language = 'assamese' | 'bengali' | 'hindi' | 'english';

export type UserType = 'learner' | 'facilitator' | 'government';

export interface User {
  id: string;
  name: string;
  groupId?: string;
  type: UserType;
  language: Language;
}

export interface Course {
  id: string;
  title: string;
  titleTranslations: Record<Language, string>;
  description: string;
  descriptionTranslations: Record<Language, string>;
  thumbnail: string;
  modules: Module[];
  totalDuration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface Module {
  id: string;
  title: string;
  titleTranslations: Record<Language, string>;
  content: ContentBlock[];
  duration: number;
  isCompleted: boolean;
}

export interface ContentBlock {
  id: string;
  type: 'text' | 'image' | 'video' | 'audio' | 'interactive';
  content: string;
  audioUrl?: string;
  interactiveData?: InteractiveData;
}

export interface InteractiveData {
  type: 'slider' | 'quiz' | 'scenario';
  config: Record<string, unknown>;
}

export interface Progress {
  courseId: string;
  completedModules: string[];
  overallProgress: number;
  lastAccessed: Date;
}

export interface Milestone {
  id: string;
  title: string;
  titleTranslations: Record<Language, string>;
  icon: string;
  isCompleted: boolean;
  isCurrent: boolean;
  date?: Date;
}

export interface FacilitatorStats {
  totalSHGs: number;
  womenTrained: number;
  activeLearners: number;
  completionRate: number;
}

export interface GovernmentStats {
  totalSHGsOnboarded: number;
  totalWomenTrained: number;
  programReach: number;
  literacyImprovementIndex: number;
  districtWiseData: DistrictData[];
}

export interface DistrictData {
  district: string;
  shgsCount: number;
  womenCount: number;
  completionRate: number;
}

export interface ScenarioConfig {
  id: string;
  title: string;
  titleTranslations: Record<Language, string>;
  minValue: number;
  maxValue: number;
  step: number;
  defaultValue: number;
  unit: string;
  visualOutcome: 'house' | 'piggybank' | 'grain' | 'education';
}

// Step type for navigation
export type AppStep = 'language' | 'onboarding' | 'dashboard' | 'course';
