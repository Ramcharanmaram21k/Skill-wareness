import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, GraduationCap, PiggyBank } from 'lucide-react';
import type { ScenarioConfig } from '@/types';
import { useApp } from '@/context/AppContext';

interface ScenarioSliderProps {
  scenario: ScenarioConfig;
}

export const ScenarioSlider: React.FC<ScenarioSliderProps> = ({ scenario }) => {
  const { language } = useApp();
  const [value, setValue] = useState(scenario.defaultValue);

  const title = scenario.titleTranslations[language] || scenario.title;

  const getVisualOutcome = () => {
    const count = Math.min(Math.ceil(value / scenario.maxValue * 5), 5);
    
    switch (scenario.visualOutcome) {
      case 'house':
        return (
          <div className="flex gap-2 justify-center flex-wrap">
            {Array.from({ length: count }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <Home className="w-8 h-8 text-green-600" />
              </motion.div>
            ))}
          </div>
        );
      case 'education':
        return (
          <div className="flex gap-2 justify-center flex-wrap">
            {Array.from({ length: count }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <GraduationCap className="w-8 h-8 text-blue-600" />
              </motion.div>
            ))}
          </div>
        );
      case 'piggybank':
        return (
          <div className="flex gap-2 justify-center flex-wrap">
            {Array.from({ length: count }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <PiggyBank className="w-8 h-8 text-pink-500" />
              </motion.div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  const getOutcomeText = () => {
    if (scenario.visualOutcome === 'education') {
      return `Your child will be ready for higher education in ${value} years`;
    }
    if (scenario.visualOutcome === 'house') {
      return `You are building towards your dream home`;
    }
    return `Saving ${scenario.unit}${value} monthly builds financial security`;
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
        {title}
      </h3>
      
      {/* Slider */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>{scenario.unit}{scenario.minValue}</span>
          <span className="font-semibold text-blue-600">
            {scenario.unit}{value}
          </span>
          <span>{scenario.unit}{scenario.maxValue}</span>
        </div>
        <input
          type="range"
          min={scenario.minValue}
          max={scenario.maxValue}
          step={scenario.step}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer
                     accent-blue-600 hover:accent-blue-700 transition-all"
        />
      </div>

      {/* Visual Outcome */}
      <div className="bg-gray-50 rounded-lg p-4 mb-4">
        <p className="text-sm text-gray-600 text-center mb-3">
          {getOutcomeText()}
        </p>
        {getVisualOutcome()}
      </div>

      {/* Simple message - no percentages or returns */}
      <p className="text-xs text-gray-500 text-center">
        Regular savings help achieve your goals over time
      </p>
    </div>
  );
};
