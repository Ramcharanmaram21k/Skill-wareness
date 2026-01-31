import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Menu, X, PlayCircle, BookOpen } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getTranslation, scenarios } from '@/data/courses';
import { AudioButton } from '@/components/ui/AudioButton';
import { ScenarioSlider } from '@/components/ui/ScenarioSlider';
import { DisclaimerBanner } from '@/components/ui/DisclaimerBanner';

export const CoursePlayer: React.FC = () => {
  const {
    language,
    currentCourse,
    currentModuleIndex,
    setCurrentModuleIndex,
    setCurrentStep,
    updateCourseProgress
  } = useApp();

  const [showSidebar, setShowSidebar] = useState(false);
  const [showScenario, setShowScenario] = useState(false);

  if (!currentCourse) return null;

  const currentModule = currentCourse.modules[currentModuleIndex];
  const title = currentCourse.titleTranslations[language] || currentCourse.title;
  const moduleTitle = currentModule.titleTranslations[language] || currentModule.title;

  const handleNext = () => {
    if (currentModuleIndex < currentCourse.modules.length - 1) {
      setCurrentModuleIndex(currentModuleIndex + 1);
    } else {
      // Course completed
      updateCourseProgress(currentCourse.id, currentModule.id);
      setCurrentStep('dashboard');
    }
  };

  const handlePrevious = () => {
    if (currentModuleIndex > 0) {
      setCurrentModuleIndex(currentModuleIndex - 1);
    }
  };

  const handleModuleComplete = () => {
    updateCourseProgress(currentCourse.id, currentModule.id);
  };

  const progress = Math.round(((currentModuleIndex + 1) / currentCourse.modules.length) * 100);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentStep('dashboard')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="font-semibold text-gray-800 text-sm sm:text-base line-clamp-1">
                {title}
              </h1>
              <p className="text-xs text-gray-500">
                {getTranslation('module', language)} {currentModuleIndex + 1} {getTranslation('of', language)} {currentCourse.modules.length}
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        
        {/* Progress bar */}
        <div className="h-1 bg-gray-200">
          <motion.div
            className="h-full bg-blue-600"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Sidebar - Module List */}
        <AnimatePresence>
          {showSidebar && (
            <motion.div
              initial={{ opacity: 0, x: -300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              className="fixed inset-y-0 left-0 w-72 bg-white shadow-lg z-10 lg:static lg:shadow-none lg:block"
            >
              <div className="p-4 border-b border-gray-200 flex items-center justify-between lg:hidden">
                <span className="font-semibold">{getTranslation('modules', language)}</span>
                <button onClick={() => setShowSidebar(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 space-y-2">
                {currentCourse.modules.map((module, index) => {
                  const modTitle = module.titleTranslations[language] || module.title;
                  const isActive = index === currentModuleIndex;
                  const isCompleted = module.isCompleted;
                  
                  return (
                    <button
                      key={module.id}
                      onClick={() => {
                        setCurrentModuleIndex(index);
                        setShowSidebar(false);
                      }}
                      className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors
                        ${isActive
                          ? 'bg-blue-50 border border-blue-200'
                          : 'hover:bg-gray-50 border border-transparent'
                        }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                        ${isCompleted
                          ? 'bg-green-500 text-white'
                          : isActive
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {isCompleted ? <Check className="w-4 h-4" /> : <span className="text-sm">{index + 1}</span>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium line-clamp-2 ${isActive ? 'text-blue-700' : 'text-gray-700'}`}>
                          {modTitle}
                        </p>
                        <p className="text-xs text-gray-500">{module.duration} {getTranslation('minutes', language)}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-32">
          <motion.div
            key={currentModule.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl mx-auto"
          >
            {/* Module Title */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                  {moduleTitle}
                </h2>
                <p className="text-sm text-gray-500">
                  {currentModule.duration} {getTranslation('minutes', language)}
                </p>
              </div>
            </div>

            {/* Content Blocks */}
            <div className="space-y-6">
              {currentModule.content.length > 0 ? (
                currentModule.content.map((block) => (
                  <div key={block.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    {block.type === 'text' && (
                      <>
                        <p className="text-gray-700 leading-relaxed mb-4">
                          {block.content}
                        </p>
                        <AudioButton text={block.content} />
                      </>
                    )}
                  </div>
                ))
              ) : (
                // Sample content for demo
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Welcome to this module! In this lesson, you will learn important concepts 
                    about managing your finances wisely. Remember, financial education is the 
                    first step towards financial independence.
                  </p>
                  <AudioButton text="Welcome to this module! In this lesson, you will learn important concepts about managing your finances wisely. Remember, financial education is the first step towards financial independence." />
                </div>
              )}

              {/* Interactive Scenario Button */}
              <motion.button
                onClick={() => setShowScenario(!showScenario)}
                className="w-full p-4 bg-gradient-to-r from-green-50 to-blue-50 
                           border-2 border-dashed border-green-300 rounded-xl
                           flex items-center justify-center gap-3 hover:bg-green-50 transition-colors"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <PlayCircle className="w-6 h-6 text-green-600" />
                <span className="font-medium text-green-700">
                  Try Interactive Scenario
                </span>
              </motion.button>

              {/* Scenario Slider */}
              <AnimatePresence>
                {showScenario && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <ScenarioSlider scenario={scenarios[0]} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </main>
      </div>

      {/* Navigation Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentModuleIndex === 0}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 
                       rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {getTranslation('previous', language)}
          </button>

          <button
            onClick={() => {
              handleModuleComplete();
              handleNext();
            }}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white 
                       rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            {currentModuleIndex === currentCourse.modules.length - 1
              ? getTranslation('completed', language)
              : getTranslation('next', language)
            }
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </footer>

      {/* Disclaimer */}
      <div className="fixed bottom-20 left-0 right-0">
        <DisclaimerBanner variant="inline" />
      </div>
    </div>
  );
};
