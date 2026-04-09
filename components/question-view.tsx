'use client';

import { CardNumber, questionsData } from '@/lib/questions-data';
import { Button } from '@/components/ui/button';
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

  const handleNext = () => {
    if (isLastQuestion) {
      onDone();
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else {
      onBack();
    }
  };

  return (
    <div className="min-h-screen w-full p-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={handleBack}
          className="px-6 py-3 rounded-lg font-semibold text-white bg-muted-foreground hover:bg-foreground transition-colors"
        >
          ← Back
        </button>
        
        <div className="text-center">
          <div className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-primary to-accent text-white font-bold text-lg">
            Card #{cardNumber}
          </div>
        </div>

        <div className="w-24"></div>
      </div>

      {/* Question Display */}
      <div className="flex-1 flex flex-col items-center justify-center gap-12">
        <div className="text-center max-w-3xl">
          <p className="text-5xl font-bold text-foreground leading-tight">
            {currentQuestion}
          </p>
        </div>

        {/* Question Progress */}
        <div className="flex gap-2">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`h-3 rounded-full transition-all ${
                index === currentQuestionIndex
                  ? 'w-8 bg-primary'
                  : index < currentQuestionIndex
                  ? 'w-6 bg-secondary'
                  : 'w-6 bg-border'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 justify-center">
        <Button
          onClick={handleBack}
          variant="outline"
          className="px-8 py-6 text-lg rounded-xl font-semibold"
        >
          Previous
        </Button>
        <Button
          onClick={handleNext}
          className="px-8 py-6 text-lg rounded-xl font-semibold bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white"
        >
          {isLastQuestion ? '✓ Done' : 'Next'}
        </Button>
      </div>
    </div>
  );
}
