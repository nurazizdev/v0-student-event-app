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
    <div
      className="min-h-screen w-full flex flex-col p-8"
      style={{
        background: `linear-gradient(135deg, #1a1410 0%, #2d2620 50%, #1a1410 100%)`,
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Parchment texture overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-5" style={{
        backgroundImage: `repeating-linear-gradient(
          90deg,
          transparent,
          transparent 2px,
          rgba(255, 255, 255, 0.5) 2px,
          rgba(255, 255, 255, 0.5) 4px
        )`,
      }}></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header with Back Button */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="text-amber-200 hover:text-amber-100 font-light tracking-widest transition-colors flex items-center gap-2 text-sm"
          >
            ← Return to Library
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center gap-14">
          {/* Book Title with Ornate Border */}
          <div className="text-center">
            <div className="inline-block relative">
              {/* Decorative frame */}
              <div className="absolute inset-0 border-2 border-amber-600 rounded-sm" style={{ top: '8px', left: '8px' }}></div>
              
              <div className="relative px-10 py-6 border-2 border-amber-600 bg-gray-900 rounded-sm bg-opacity-90">
                {/* Corner decorations */}
                <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-amber-600"></div>
                <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-amber-600"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-amber-600"></div>
                <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-amber-600"></div>

                <p className="text-amber-50 font-serif text-4xl font-bold leading-tight">
                  {card.bookName}
                </p>
              </div>
            </div>
          </div>

          {/* Elegant divider */}
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-amber-600"></div>
            <svg className="w-4 h-4 text-amber-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
            </svg>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-amber-600"></div>
          </div>

          {/* All Three Questions Display */}
          <div className="w-full max-w-3xl space-y-12">
            {card.questions.map((question, index) => (
              <div key={index} className="relative pl-8">
                {/* Question number with ornate circle */}
                <div className="absolute left-0 top-0">
                  <div className="relative">
                    <div className="w-8 h-8 border-2 border-amber-600 rounded-full flex items-center justify-center">
                      <span className="text-amber-600 font-serif font-bold text-sm">{String.fromCharCode(64 + index + 1)}</span>
                    </div>
                  </div>
                </div>

                {/* Question text */}
                <div className="border-l-2 border-amber-600 pl-6 py-2">
                  <p className="text-xl font-serif font-light text-amber-50 leading-relaxed italic">
                    {question}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Decorative footer divider */}
          <div className="flex items-center justify-center gap-4 pt-8">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-amber-600"></div>
            <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-amber-600"></div>
          </div>
        </div>

        {/* Done Button */}
        <div className="flex gap-4 justify-center mt-12">
          <button
            onClick={onDone}
            className="
              px-12 py-4 rounded-sm border-2 border-amber-600
              bg-amber-600 hover:bg-amber-700 text-gray-900
              font-serif font-bold text-lg tracking-wider
              transition-all duration-300 hover:shadow-lg
            "
          >
            ✓ Mark as Read
          </button>
        </div>
      </div>
    </div>
  );
}
