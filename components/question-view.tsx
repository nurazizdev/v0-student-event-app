'use client';

import { CardNumber, questionsData } from '@/lib/questions-data';
import { useState } from 'react';

interface QuestionViewProps {
  cardNumber: CardNumber;
  onBack: () => void;
  onDone: () => void;
}

export function QuestionView({ cardNumber, onBack, onDone }: QuestionViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const questions = questionsData[cardNumber];
  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const isFirstQuestion = currentQuestionIndex === 0;

  const handleNext = () => {
    if (isLastQuestion) {
      onDone();
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else {
      onBack();
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-950 flex flex-col p-6 sm:p-8">
      {/* Header with Back Button */}
      <div className="mb-8 sm:mb-12">
        <button
          onClick={handlePrevious}
          className="text-amber-100 hover:text-amber-50 font-serif text-lg transition-colors flex items-center gap-2"
        >
          ← Back
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8 sm:gap-12">
        {/* Card Number Badge */}
        <div className="text-center">
          <div className="inline-block px-6 sm:px-8 py-3 sm:py-4 border-2 border-amber-600 bg-gray-900 rounded-sm">
            <p className="text-amber-100 font-serif text-xl sm:text-2xl font-bold">
              Card #{cardNumber}
            </p>
          </div>
        </div>

        {/* Question Display */}
        <div className="text-center max-w-2xl sm:max-w-3xl">
          <p className="text-3xl sm:text-5xl font-serif font-bold text-amber-100 leading-tight">
            {currentQuestion}
          </p>
        </div>

        {/* Question Progress Indicator */}
        <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`h-2 sm:h-3 rounded-full transition-all ${
                index === currentQuestionIndex
                  ? 'w-6 sm:w-8 bg-amber-600'
                  : index < currentQuestionIndex
                  ? 'w-4 sm:w-6 bg-amber-800'
                  : 'w-4 sm:w-6 bg-gray-700'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 sm:gap-6 justify-center mt-8 sm:mt-12">
        <button
          onClick={handlePrevious}
          disabled={isFirstQuestion && true}
          className="px-6 sm:px-8 py-3 sm:py-4 rounded-sm border-2 border-amber-600 text-amber-100 font-serif font-bold text-lg hover:bg-amber-950 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← Previous
        </button>
        <button
          onClick={handleNext}
          className="px-6 sm:px-8 py-3 sm:py-4 rounded-sm bg-amber-600 hover:bg-amber-700 text-gray-900 font-serif font-bold text-lg transition-colors"
        >
          {isLastQuestion ? '✓ Done' : 'Next →'}
        </button>
      </div>
    </div>
  );
}
