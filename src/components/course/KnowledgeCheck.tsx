/**
 * KnowledgeCheck Component
 * =========================
 * Interactive quiz for end-of-module assessment.
 * Gamified with instant feedback and scoring.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Award, ChevronRight, RotateCcw } from 'lucide-react';

interface Question {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation?: string;
}

interface KnowledgeCheckProps {
    questions: Question[];
    onComplete: (score: number, totalQuestions: number) => void;
    passingScore?: number;
}

export const KnowledgeCheck: React.FC<KnowledgeCheckProps> = ({
    questions,
    onComplete,
    passingScore = 70,
}) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [score, setScore] = useState(0);
    const [isComplete, setIsComplete] = useState(false);

    const currentQuestion = questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === questions.length - 1;
    const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;
    const finalScore = Math.round((score / questions.length) * 100);

    const handleAnswerSelect = (answerIndex: number) => {
        if (showFeedback) return;
        setSelectedAnswer(answerIndex);
    };

    const handleSubmit = () => {
        if (selectedAnswer === null) return;

        const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
        if (isCorrect) {
            setScore(score + 1);
        }
        setShowFeedback(true);
    };

    const handleNext = () => {
        if (isLastQuestion) {
            setIsComplete(true);
            onComplete(score + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0), questions.length);
        } else {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedAnswer(null);
            setShowFeedback(false);
        }
    };

    const handleRetry = () => {
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setShowFeedback(false);
        setScore(0);
        setIsComplete(false);
    };

    if (isComplete) {
        const passed = finalScore >= passingScore;

        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 max-w-2xl mx-auto"
            >
                {/* Trophy icon */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className={`w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center shadow-xl ${
                        passed
                            ? 'bg-gradient-to-br from-emerald-500 to-teal-600'
                            : 'bg-gradient-to-br from-amber-500 to-orange-600'
                    }`}
                >
                    <Award className="w-12 h-12 text-white" />
                </motion.div>

                {/* Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl font-black text-gray-900 text-center mb-3"
                >
                    {passed ? 'Congratulations! 🎉' : 'Good Try! 💪'}
                </motion.h2>

                {/* Score */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-center mb-6"
                >
                    <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2">
                        {finalScore}%
                    </div>
                    <p className="text-gray-600 text-lg">
                        You scored {score} out of {questions.length} questions correctly
                    </p>
                </motion.div>

                {/* Message */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-center text-gray-600 mb-8 leading-relaxed"
                >
                    {passed
                        ? "Excellent work! You've demonstrated a strong understanding of the material."
                        : `You need ${passingScore}% to pass. Keep learning and try again!`}
                </motion.p>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    {!passed && (
                        <motion.button
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleRetry}
                            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-shadow focus-ring"
                            type="button"
                        >
                            <RotateCcw className="w-5 h-5" />
                            <span>Try Again</span>
                        </motion.button>
                    )}
                    <motion.button
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => window.location.reload()}
                        className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 ${
                            passed
                                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        } font-bold rounded-xl shadow-lg hover:shadow-xl transition-all focus-ring`}
                        type="button"
                    >
                        <span>Continue</span>
                        <ChevronRight className="w-5 h-5" />
                    </motion.button>
                </motion.div>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 max-w-2xl mx-auto"
        >
            {/* Progress bar */}
            <div className="mb-6">
                <div className="flex justify-between text-sm font-semibold text-gray-600 mb-2">
                    <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
                    <span>{Math.round(progressPercentage)}%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercentage}%` }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    />
                </div>
            </div>

            {/* Question */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentQuestion.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 leading-tight">
                        {currentQuestion.question}
                    </h3>

                    {/* Options */}
                    <div className="space-y-3 mb-6">
                        {currentQuestion.options.map((option, index) => {
                            const isSelected = selectedAnswer === index;
                            const isCorrect = index === currentQuestion.correctAnswer;
                            const showCorrect = showFeedback && isCorrect;
                            const showIncorrect = showFeedback && isSelected && !isCorrect;

                            return (
                                <motion.button
                                    key={index}
                                    onClick={() => handleAnswerSelect(index)}
                                    disabled={showFeedback}
                                    whileHover={showFeedback ? {} : { scale: 1.01, x: 4 }}
                                    whileTap={showFeedback ? {} : { scale: 0.99 }}
                                    className={`
                                        w-full p-4 rounded-xl text-left font-medium transition-all
                                        border-2 flex items-center gap-3 min-h-[60px]
                                        ${
                                            showCorrect
                                                ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                                                : showIncorrect
                                                ? 'bg-red-50 border-red-500 text-red-900'
                                                : isSelected
                                                ? 'bg-blue-50 border-blue-500 text-blue-900'
                                                : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-100'
                                        }
                                        ${showFeedback ? 'cursor-default' : 'cursor-pointer'}
                                    `}
                                    type="button"
                                >
                                    {/* Icon */}
                                    <div className={`
                                        w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                                        ${
                                            showCorrect
                                                ? 'bg-emerald-500 text-white'
                                                : showIncorrect
                                                ? 'bg-red-500 text-white'
                                                : isSelected
                                                ? 'bg-blue-500 text-white'
                                                : 'bg-gray-300 text-gray-600'
                                        }
                                    `}>
                                        {showCorrect ? (
                                            <Check className="w-5 h-5" />
                                        ) : showIncorrect ? (
                                            <X className="w-5 h-5" />
                                        ) : (
                                            <span className="text-sm font-bold">{String.fromCharCode(65 + index)}</span>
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
                        {showFeedback && currentQuestion.explanation && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-200"
                            >
                                <p className="text-sm font-semibold text-blue-900 mb-1">Explanation:</p>
                                <p className="text-sm text-blue-700 leading-relaxed">{currentQuestion.explanation}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Submit / Next button */}
                    <motion.button
                        onClick={showFeedback ? handleNext : handleSubmit}
                        disabled={selectedAnswer === null}
                        whileHover={{ scale: selectedAnswer === null ? 1 : 1.02, y: selectedAnswer === null ? 0 : -2 }}
                        whileTap={{ scale: selectedAnswer === null ? 1 : 0.98 }}
                        className={`
                            w-full py-4 px-6 rounded-xl font-bold text-base
                            flex items-center justify-center gap-2 transition-all
                            shadow-lg hover:shadow-xl min-h-[56px] focus-ring
                            ${
                                selectedAnswer === null
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : showFeedback
                                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                            }
                        `}
                        type="button"
                    >
                        <span>{showFeedback ? (isLastQuestion ? 'See Results' : 'Next Question') : 'Submit Answer'}</span>
                        {showFeedback && <ChevronRight className="w-5 h-5" />}
                    </motion.button>
                </motion.div>
            </AnimatePresence>
        </motion.div>
    );
};

export default KnowledgeCheck;
