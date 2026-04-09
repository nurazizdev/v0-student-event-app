'use client';

import { BookSpineCard } from './book-spine-card';

interface HomeViewProps {
  eventName: string;
  selectedCards: Set<string>;
  onCardClick: (bosqich: 1 | 2, number: 1 | 2 | 3 | 4 | 5 | 6 | 7) => void;
}

export function HomeView({ eventName, selectedCards, onCardClick }: HomeViewProps) {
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

      {/* Content container */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header Section */}
        <div className="text-center pb-16 pt-4">
          {/* Ornate icon - Quill & Inkwell */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <svg
              className="w-12 h-12 text-amber-600"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              {/* Quill pen */}
              <path d="M3 20h18v2H3v-2zm0-2h18v-2H3v2zm5-8c0-1.66-1.34-3-3-3S2 8.34 2 10s1.34 3 3 3 3-1.34 3-3zm10-7c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
            </svg>
            <div className="w-12 h-12 border-2 border-amber-600 rounded-full"></div>
          </div>

          {/* Main Title with drop cap style */}
          <h1 className="text-7xl font-serif font-bold text-amber-50 tracking-wider mb-4 leading-tight">
            {eventName}
          </h1>

          {/* Elegant divider */}
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-amber-600"></div>
            <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-amber-600"></div>
          </div>

          <p className="text-amber-200 text-lg font-light tracking-widest italic">
            A Celebration of Literary Knowledge
          </p>
        </div>

        {/* Bookshelf Container */}
        <div className="flex-1 flex flex-col items-center justify-center gap-24">
          {/* 1-BOSQICH Shelf (Navy Blue Leather) */}
          <div className="w-full">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold text-amber-600 tracking-widest">
                I • BOSQICH
              </h2>
              <p className="text-amber-200 text-sm mt-2">Foundation of Knowledge</p>
            </div>

            {/* Wooden shelf effect */}
            <div className="relative">
              <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-b from-amber-900 to-amber-950 rounded-sm"></div>
              <div className="flex gap-8 justify-center px-8 pb-6">
                {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                  <BookSpineCard
                    key={`1-${num}`}
                    bosqich={1}
                    number={num as 1 | 2 | 3 | 4 | 5 | 6 | 7}
                    isSelected={selectedCards.has(`1-${num}`)}
                    onClick={() => onCardClick(1, num as 1 | 2 | 3 | 4 | 5 | 6 | 7)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 2-BOSQICH Shelf (Deep Red/Burgundy Leather) */}
          <div className="w-full">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold text-amber-600 tracking-widest">
                II • BOSQICH
              </h2>
              <p className="text-amber-200 text-sm mt-2">Depths of Reflection</p>
            </div>

            {/* Wooden shelf effect */}
            <div className="relative">
              <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-b from-amber-900 to-amber-950 rounded-sm"></div>
              <div className="flex gap-8 justify-center px-8 pb-6">
                {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                  <BookSpineCard
                    key={`2-${num}`}
                    bosqich={2}
                    number={num as 1 | 2 | 3 | 4 | 5 | 6 | 7}
                    isSelected={selectedCards.has(`2-${num}`)}
                    onClick={() => onCardClick(2, num as 1 | 2 | 3 | 4 | 5 | 6 | 7)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-12">
          <p className="text-amber-200 opacity-75 font-light tracking-widest text-sm">
            Select a volume to explore its contents
          </p>
        </div>
      </div>
    </div>
  );
}
