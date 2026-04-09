'use client';

import { questionsData } from '@/lib/questions-data';
import { useState } from 'react';

interface QuestionViewProps {
  bosqich: 1 | 2;
  cardNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  onBack: () => void;
  onDone: () => void;
}

export function QuestionView({ bosqich, cardNumber, onBack, onDone }: QuestionViewProps) {
  const card = questionsData.find((c) => c.bosqich === bosqich && c.number === cardNumber);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);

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
      {/* Cinematic flickering candlelight overlay */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: `radial-gradient(ellipse at center, rgba(184, 134, 11, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%)`,
        animation: 'flicker 4s ease-in-out infinite',
      }}></div>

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

      {/* Victorian botanical watermark */}
      <div className="fixed inset-0 pointer-events-none opacity-3" style={{
        backgroundImage: `radial-gradient(ellipse at 20% 80%, rgba(184, 134, 11, 0.3) 0%, transparent 50%),
                          radial-gradient(ellipse at 80% 20%, rgba(184, 134, 11, 0.3) 0%, transparent 50%)`,
      }}></div>

      <style>{`
        @keyframes flicker {
          0%, 100% { opacity: 0.95; }
          25% { opacity: 0.92; }
          50% { opacity: 0.98; }
          75% { opacity: 0.93; }
        }
      `}</style>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header with Back Button */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="text-amber-300 hover:text-amber-200 font-light tracking-widest transition-colors flex items-center gap-3 text-2xl"
          >
            ← Return to Library
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center gap-16 px-12">
          {/* Book Title with Ornate Parchment Frame */}
          <div className="text-center">
            <div 
              className="inline-block relative px-16 py-10 rounded-lg shadow-2xl border-4 border-amber-700"
              style={{
                background: `linear-gradient(135deg, rgba(184, 134, 11, 0.15) 0%, rgba(160, 120, 50, 0.1) 100%), 
                           linear-gradient(to bottom, #2d2620, #1a1410)`,
                boxShadow: `0 0 40px rgba(184, 134, 11, 0.3), inset 0 0 20px rgba(184, 134, 11, 0.1)`,
              }}
            >
              {/* Corner ornaments */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-4 border-l-4 border-amber-700"></div>
              <div className="absolute -top-3 -right-3 w-6 h-6 border-t-4 border-r-4 border-amber-700"></div>
              <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-4 border-l-4 border-amber-700"></div>
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-4 border-r-4 border-amber-700"></div>

              <p className="text-amber-50 font-serif text-6xl font-black leading-tight tracking-wider drop-shadow-lg">
                {card.bookName}
              </p>
            </div>
          </div>

          {/* Hand-inked calligraphy style divider */}
          <div className="flex items-center justify-center gap-6 w-full max-w-4xl py-4">
            <div className="flex-1 h-1 bg-gradient-to-r from-transparent via-amber-700 to-transparent"></div>
            <svg className="w-8 h-8 text-amber-700 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
            </svg>
            <div className="flex-1 h-1 bg-gradient-to-l from-transparent via-amber-700 to-transparent"></div>
          </div>

          {/* Questions with Wax-Seal Option Buttons */}
          <div className="w-full max-w-5xl space-y-20">
            {card.questions.map((question, qIndex) => (
              <div key={qIndex} className="flex flex-col items-center gap-8">
                {/* Question display */}
                <div className="text-center max-w-3xl">
                  <div className="flex items-start gap-6 justify-center">
                    {/* Large ornate number badge */}
                    <div className="flex-shrink-0 relative w-20 h-20 flex items-center justify-center">
                      <div 
                        className="absolute inset-0 rounded-full border-4 border-amber-700 shadow-lg"
                        style={{
                          background: `radial-gradient(circle at 30% 30%, rgba(184, 134, 11, 0.4), rgba(184, 134, 11, 0.1))`,
                        }}
                      ></div>
                      <span className="text-6xl font-serif font-black text-amber-100 relative z-10">
                        {qIndex + 1}
                      </span>
                    </div>

                    {/* Question text */}
                    <div className="flex-1 text-left pt-2">
                      <p className="text-4xl font-serif font-light text-amber-50 leading-relaxed">
                        {question}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Wax-seal answer options */}
                <div className="flex gap-12 justify-center flex-wrap">
                  {[1, 2, 3].map((optionNum) => (
                    <button
                      key={optionNum}
                      onClick={() => {
                        const newAnswers = [...selectedAnswers];
                        newAnswers[qIndex] = optionNum;
                        setSelectedAnswers(newAnswers);
                      }}
                      className={`
                        relative w-36 h-36 rounded-full font-serif font-black text-5xl
                        transition-all duration-300 transform
                        flex items-center justify-center
                        shadow-2xl hover:shadow-xl
                        ${
                          selectedAnswers[qIndex] === optionNum
                            ? 'scale-110 bg-amber-600 text-gray-900 border-4 border-amber-400'
                            : 'bg-amber-700 hover:bg-amber-600 text-amber-50 border-4 border-amber-600 hover:scale-105'
                        }
                      `}
                      style={{
                        background: selectedAnswers[qIndex] === optionNum
                          ? `radial-gradient(circle at 30% 30%, rgba(255, 200, 100, 0.6), #B8860B)`
                          : `radial-gradient(circle at 30% 30%, rgba(184, 134, 11, 0.5), #92620A)`,
                        clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 50% 85%, 18% 100%, 0% 38%)',
                      }}
                    >
                      <span className="drop-shadow-lg">{optionNum}</span>
                      {selectedAnswers[qIndex] === optionNum && (
                        <div className="absolute inset-0 rounded-full border-4 border-amber-300 animate-pulse"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Decorative footer divider */}
          <div className="flex items-center justify-center gap-4 pt-16">
            <div className="w-20 h-1 bg-gradient-to-r from-transparent to-amber-700"></div>
            <div className="w-3 h-3 bg-amber-700 rounded-full"></div>
            <div className="w-20 h-1 bg-gradient-to-l from-transparent to-amber-700"></div>
          </div>
        </div>

        {/* Completion Button */}
        <div className="flex gap-8 justify-center mt-16 flex-wrap">
          <button
            onClick={onDone}
            className="
              px-16 py-6 rounded-lg border-4 border-amber-600
              bg-amber-600 hover:bg-amber-700 text-gray-900
              font-serif font-black text-3xl tracking-wider
              transition-all duration-300 hover:shadow-2xl
              transform hover:scale-105 active:scale-95
              drop-shadow-lg
            "
          >
            ✓ Mark as Read
          </button>
        </div>
      </div>
    </div>
  );
}
