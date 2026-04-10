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
      className="w-full flex flex-col"
      style={{
        background: `linear-gradient(135deg, #1a1410 0%, #2d2620 50%, #1a1410 100%)`,
        backgroundAttachment: 'fixed',
        scrollSnapType: 'y mandatory',
        overflowY: 'scroll',
      }}
    >
      {/* Cinematic flickering candlelight overlay */}
      <div className="fixed inset-0 pointer-events-none z-0" style={{
        background: `radial-gradient(ellipse at center, rgba(184, 134, 11, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%)`,
        animation: 'flicker 4s ease-in-out infinite',
      }}></div>

      {/* Parchment texture overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-5 z-0" style={{
        backgroundImage: `repeating-linear-gradient(
          90deg,
          transparent,
          transparent 2px,
          rgba(255, 255, 255, 0.5) 2px,
          rgba(255, 255, 255, 0.5) 4px
        )`,
      }}></div>

      {/* Victorian botanical watermark */}
      <div className="fixed inset-0 pointer-events-none opacity-3 z-0" style={{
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

      {/* SECTION 1: Book Title */}
      <section
        className="relative z-10 w-full h-screen flex flex-col items-center justify-between p-8 overflow-hidden"
        style={{ scrollSnapAlign: 'start', scrollSnapStop: 'always' }}
      >
        {/* Back Button */}
        <div className="pt-8">
          <button
            onClick={onBack}
            className="text-amber-300 hover:text-amber-200 font-light tracking-widest transition-colors flex items-center gap-3 text-2xl"
          >
            ← Orqaga qaytish
          </button>
        </div>

        {/* Title centered in middle */}
        <div className="flex-1 flex items-center justify-center w-full">
          <div className="text-center">
            <div
              className="inline-block relative px-16 py-10 rounded-lg shadow-2xl border-4 border-amber-700"
              style={{
                background: `linear-gradient(135deg, rgba(184, 134, 11, 0.15) 0%, rgba(160, 120, 50, 0.1) 100%), 
                           linear-gradient(to bottom, #2d2620, #1a1410)`,
                boxShadow: `0 0 40px rgba(184, 134, 11, 0.3), inset 0 0 20px rgba(184, 134, 11, 0.1)`,
              }}
            >
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-4 border-l-4 border-amber-700"></div>
              <div className="absolute -top-3 -right-3 w-6 h-6 border-t-4 border-r-4 border-amber-700"></div>
              <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-4 border-l-4 border-amber-700"></div>
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-4 border-r-4 border-amber-700"></div>

              <p className="text-amber-50 font-serif text-6xl font-black leading-tight tracking-wider drop-shadow-lg">
                {card.bookName}
              </p>
            </div>
          </div>
        </div>

        {/* Footer spacing */}
        <div className="pb-8"></div>
      </section>

      {/* QUESTIONS SECTIONS - Each question gets its own snap section */}
      {card.questions.map((question, qIndex) => (
        <section
          key={qIndex}
          className="relative z-10 w-full h-screen flex flex-col items-center justify-between p-8 overflow-hidden"
          style={{ scrollSnapAlign: 'start', scrollSnapStop: 'always' }}
        >
          {/* Top spacing */}
          <div className="pt-8"></div>

          {/* Question content - centered */}
          <div className="flex-1 flex flex-col items-center justify-center gap-16 px-12 w-full">
            {/* Question display */}
            <div className="text-center max-w-3xl">
              <div className="flex flex-col items-center gap-8">
                {/* Large ornate number badge */}
                <div className="relative w-20 h-20 flex items-center justify-center">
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
                <div className="text-center">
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
                    ${selectedAnswers[qIndex] === optionNum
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

          {/* Bottom spacing */}
          <div className="pb-8"></div>
        </section>
      ))}

      {/* FINAL SECTION: Completion Button */}
      <section
        className="relative z-10 w-full h-screen flex flex-col items-center justify-center p-8 overflow-hidden"
        style={{ scrollSnapAlign: 'start', scrollSnapStop: 'always' }}
      >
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
          ✓ Tayyor
        </button>
      </section>
    </div>
  );
}
