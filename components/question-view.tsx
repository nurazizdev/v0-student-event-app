'use client';

import { questionsData } from '@/lib/questions-data';

interface QuestionViewProps {
  bosqich: 1 | 2;
  cardNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  onBack: () => void;
  onDone: () => void;
}

export function QuestionView({ bosqich, cardNumber, onBack, onDone }: QuestionViewProps) {
  const card = questionsData.find((c) => c.bosqich === bosqich && c.number === cardNumber);

  if (!card) {
    return (
      <div className="min-h-screen w-full bg-gray-950 flex items-center justify-center">
        <p className="text-amber-100 font-serif text-2xl">Card not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gray-950 flex flex-col p-8">
      {/* Header with Back Button */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="text-amber-100 hover:text-amber-50 font-serif text-lg transition-colors flex items-center gap-2"
        >
          ← Back to Cards
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-12">
        {/* Book Name Badge */}
        <div className="text-center">
          <div className="inline-block px-8 py-4 border-4 border-amber-600 bg-gray-900 rounded-lg">
            <p className="text-amber-50 font-serif text-3xl font-bold">
              {card.bookName}
            </p>
          </div>
        </div>

        {/* All Three Questions Display */}
        <div className="w-full max-w-4xl space-y-10">
          {card.questions.map((question, index) => (
            <div
              key={index}
              className="border-l-4 border-amber-600 pl-8 py-4"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center">
                  <p className="text-gray-900 font-serif font-bold text-lg">
                    {index + 1}
                  </p>
                </div>
                <p className="text-2xl font-serif font-bold text-amber-50 leading-tight pt-1">
                  {question}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
      </div>

      {/* Done Button */}
      <div className="flex gap-4 justify-center mt-8">
        <button
          onClick={onDone}
          className="px-12 py-4 rounded-lg bg-amber-600 hover:bg-amber-700 text-gray-900 font-serif font-bold text-xl transition-colors"
        >
          ✓ Mark Complete
        </button>
      </div>
    </div>
  );
}
