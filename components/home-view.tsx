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
        <div className="text-center pb-20 pt-8">
          {/* Ornate Quill & Inkwell Icon - Larger */}
          <div className="flex items-center justify-center gap-6 mb-10">
            <svg
              className="w-24 h-24 text-amber-600"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M3 20h18v2H3v-2zm0-2h18v-2H3v2zm5-8c0-1.66-1.34-3-3-3S2 8.34 2 10s1.34 3 3 3 3-1.34 3-3zm10-7c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
            </svg>
            <div className="w-20 h-20 border-4 border-amber-600 rounded-full shadow-xl"></div>
          </div>

          {/* Main Title - Cinematic sizing */}
          <h1 className="text-9xl font-serif font-black text-amber-50 tracking-widest mb-6 leading-tight drop-shadow-lg" style={{ letterSpacing: '0.15em' }}>
            {eventName}
          </h1>

          {/* Ornate wrought-iron style divider */}
          <div className="flex items-center justify-center gap-6 mb-4">
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-600 to-amber-600"></div>
            <svg className="w-8 h-8 text-amber-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            <div className="w-24 h-1 bg-gradient-to-l from-transparent via-amber-600 to-amber-600"></div>
          </div>

          <p className="text-3xl font-serif font-light text-amber-200 tracking-widest italic mb-2">
            A Celebration of Literary Knowledge
          </p>
          <p className="text-lg text-amber-300 tracking-widest opacity-80">Select a Volume to Read</p>
        </div>

        {/* Bookshelf Container */}
        <div className="flex-1 flex flex-col items-center justify-center gap-24">
          {/* 1-BOSQICH Shelf (Navy Blue Leather) */}
          <div className="w-full">
            {/* Ornate wrought-iron divider */}
            <div className="flex items-center justify-center gap-4 mb-16">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-700 to-transparent"></div>
              <svg className="w-12 h-12 text-amber-700 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c5.33 4.55 8 8.48 8 11.8 0 4.98-2.67 7.2-8 7.2s-8-2.22-8-7.2c0-3.32 2.67-7.25 8-11.8z" />
              </svg>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-amber-700 to-transparent"></div>
            </div>

            <div className="text-center mb-16">
              <h2 className="text-7xl font-serif font-black text-amber-600 tracking-widest drop-shadow-lg" style={{ letterSpacing: '0.1em' }}>
                I • BOSQICH
              </h2>
              <p className="text-amber-300 text-2xl mt-4 font-light tracking-wider">Foundation of Knowledge</p>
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

          {/* Ornate wrought-iron divider between sections */}
          <div className="w-full flex items-center justify-center gap-6 py-12">
            <div className="flex-1 h-1 bg-gradient-to-r from-transparent via-amber-700 to-transparent"></div>
            <svg className="w-16 h-16 text-amber-700 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
            </svg>
            <div className="flex-1 h-1 bg-gradient-to-l from-transparent via-amber-700 to-transparent"></div>
          </div>

          {/* 2-BOSQICH Shelf (Deep Red/Burgundy Leather) */}
          <div className="w-full">
            <div className="text-center mb-16">
              <h2 className="text-7xl font-serif font-black text-amber-600 tracking-widest drop-shadow-lg" style={{ letterSpacing: '0.1em' }}>
                II • BOSQICH
              </h2>
              <p className="text-amber-300 text-2xl mt-4 font-light tracking-wider">Depths of Reflection</p>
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
          <p className="text-amber-200 opacity-75 font-light tracking-widest text-2xl">
            Select a Volume to Explore Its Contents
          </p>
        </div>
      </div>
    </div>
  );
}
