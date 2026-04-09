'use client';

import { CardNumber } from '@/lib/questions-data';

interface HomeViewProps {
  eventName: string;
  selectedNumbers: Set<CardNumber>;
  onCardClick: (num: CardNumber) => void;
}

export function HomeView({ eventName, selectedNumbers, onCardClick }: HomeViewProps) {
  const cards: CardNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

  return (
    <div className="min-h-screen w-full p-8 flex flex-col gap-12">
      <div className="text-center">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent mb-4">
          {eventName}
        </h1>
        <p className="text-xl text-muted-foreground font-semibold">
          Click a card to discover your question
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="grid grid-cols-4 gap-6 w-full max-w-6xl">
          {cards.map((num) => {
            const isSelected = selectedNumbers.has(num);
            return (
              <button
                key={num}
                onClick={() => onCardClick(num)}
                disabled={isSelected}
                className={`
                  aspect-square rounded-2xl text-4xl font-black
                  transition-all duration-300 transform
                  flex items-center justify-center
                  cursor-pointer relative overflow-hidden group
                  ${
                    isSelected
                      ? 'bg-gray-200 text-gray-400 scale-95 opacity-60'
                      : 'bg-gradient-to-br from-primary to-accent text-white shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95'
                  }
                `}
              >
                {!isSelected && (
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                )}
                <span className={isSelected ? 'line-through' : ''}>
                  {num}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
