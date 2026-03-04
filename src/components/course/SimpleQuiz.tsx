/**
 * SimpleQuiz Component
 * =====================
 * Simple MCQ quiz with immediate feedback.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, ChevronRight, Award } from 'lucide-react';

interface QuizQuestion {
    question: string;
    options: string[];
    correct: number;
    explanation: string;
}

interface SimpleQuizProps {
    questions: QuizQuestion[];
    title?: string;
}

export const SimpleQuiz: React.FC<SimpleQuizProps> = ({
    questions,
    title = 'Knowledge Check',
}) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);
    const [showResults, setShowResults] = useState(false);

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correct;
    const isLastQuestion = currentQuestionIndex === questions.length - 1;

    const handleSelectAnswer = (index: number) => {
        if (isAnswered) return;
        setSelectedAnswer(index);
    };

    const handleSubmit = () => {
        if (selectedAnswer === null) return;
        setIsAnswered(true);
        if (isCorrect) {
            setScore(score + 1);
        }
    };

    const handleNext = () => {
        if (isLastQuestion) {
            setShowResults(true);
        } else {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedAnswer(null);
            setIsAnswered(false);
        }
    };

    const handleRetry = () => {
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setScore(0);
        setShowResults(false);
    };

    if (showResults) {
        const percentage = Math.round((score / questions.length) * 100);
        const passed = percentage >= 70;

        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-8 shadow-lg shadow-gray-100/50 border border-gray-100"
            >
                {/* Trophy */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className={`w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center shadow-xl ${
                        passed
                            ? 'bg-gradient-to-br from-emerald-500 to-teal-600'
                            : 'bg-gradient-to-br from-amber-500 to-orange-600'
                    }`}
                >
                    <Award className="w-10 h-10 text-white" />
                </motion.div>

                {/* Title */}
                <h3 className="text-3xl font-black text-gray-900 text-center mb-3">
                    {passed ? 'Great Job! 🎉' : 'Keep Learning! 💪'}
                </h3>

                {/* Score */}
                <div className="text-center mb-6">
                    <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2">
                        {percentage}%
                    </div>
                    <p className="text-gray-600">
                        You got {score} out of {questions.length} correct
                    </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <motion.button
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleRetry}
                        className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                        type="button"
                    >
                        Try Again
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleRetry}
                        className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors"
                        type="button"
                    >
                        Review
                    </motion.button>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg shadow-gray-100/50 border border-gray-100"
        >
            {/* Header */}
            <div className="mb-6 pb-4 border-b border-gray-100">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-black text-gray-900">{title}</h3>
                    <span className="text-sm font-semibold text-gray-500">
                        {currentQuestionIndex + 1} / {questions.length}
                    </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>
            </div>

            {/* Question */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentQuestionIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-6 leading-tight">
                        {currentQuestion.question}
                    </h4>

                    {/* Options */}
                    <div className="space-y-3 mb-6">
                        {currentQuestion.options.map((option, index) => {
                            const isSelected = selectedAnswer === index;
                            const isCorrectOption = index === currentQuestion.correct;
                            const showCorrect = isAnswered && isCorrectOption;
                            const showIncorrect = isAnswered && isSelected && !isCorrectOption;

                            return (
                                <motion.button
                                    key={index}
                                    onClick={() => handleSelectAnswer(index)}
                                    disabled={isAnswered}
                                    whileHover={isAnswered ? {} : { scale: 1.01, x: 4 }}
                                    whileTap={isAnswered ? {} : { scale: 0.99 }}
                                    className={`
                                        w-full p-4 rounded-xl text-left font-medium transition-all
                                        border-2 flex items-center gap-3
                                        ${
                                            showCorrect
                                                ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                                                : showIncorrect
                                                ? 'bg-red-50 border-red-500 text-red-900'
                                                : isSelected
                                                ? 'bg-blue-50 border-blue-500 text-blue-900'
                                                : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-100'
                                        }
                                        ${isAnswered ? 'cursor-default' : 'cursor-pointer'}
                                    `}
                                    type="button"
                                >
                                    {/* Icon */}
                                    <div className={`
                                        w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold
                                        ${
                                            showCorrect
                                                ? 'bg-emerald-500 text-white'
                                                : showIncorrect
                                                ? 'bg-red-500 text-white'
                                                : isSelected
                                                ? 'bg-blue-500 text-white'
                                                : 'bg-gray-200 text-gray-600'
                                        }
                                    `}>
                                        {showCorrect ? (
                                            <Check className="w-5 h-5" />
                                        ) : showIncorrect ? (
                                            <X className="w-5 h-5" />
                                        ) : (
                                            <span className="text-sm">{String.fromCharCode(65 + index)}</span>
                                        )}
                                    </div>

                                    {/* Option text */}
                                    <span className="flex-1">{option}</span>
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* Explanation */}
                    <AnimatePresence>
                        {isAnswered && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className={`mb-6 p-4 rounded-xl border ${
                                    isCorrect
                                        ? 'bg-emerald-50 border-emerald-200'
                                        : 'bg-amber-50 border-amber-200'
                                }`}
                            >
                                <p className="text-sm font-semibold text-gray-900 mb-1">
                                    {isCorrect ? '✓ Correct!' : '✗ Not quite'}
                                </p>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    {currentQuestion.explanation}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Submit / Next button */}
                    <motion.button
                        onClick={isAnswered ? handleNext : handleSubmit}
                        disabled={selectedAnswer === null && !isAnswered}
                        whileHover={{ scale: selectedAnswer === null && !isAnswered ? 1 : 1.02, y: selectedAnswer === null && !isAnswered ? 0 : -2 }}
                        whileTap={{ scale: selectedAnswer === null && !isAnswered ? 1 : 0.98 }}
                        className={`
                            w-full py-4 px-6 rounded-xl font-bold text-base
                            flex items-center justify-center gap-2 transition-all
                            shadow-lg hover:shadow-xl
                            ${
                                selectedAnswer === null && !isAnswered
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : isAnswered
                                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                            }
                        `}
                        type="button"
                    >
                        <span>{isAnswered ? (isLastQuestion ? 'See Results' : 'Next Question') : 'Submit Answer'}</span>
                        {isAnswered && <ChevronRight className="w-5 h-5" />}
                    </motion.button>
                </motion.div>
            </AnimatePresence>
        </motion.div>
    );
};

export default SimpleQuiz;
