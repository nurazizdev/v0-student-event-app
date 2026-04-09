'use client';

import { CardNumber } from '@/lib/questions-data';

interface HomeViewProps {
  eventName: string;
  selectedNumbers: Set<CardNumber>;
  onCardClick: (num: CardNumber) => void;
}

export function HomeView({ eventName, selectedNumbers, onCardClick }: HomeViewProps) {
  const topRow: CardNumber[] = [1, 2, 3, 4, 5, 6, 7];
  const bottomRow: CardNumber[] = [8, 9, 10, 11, 12, 13, 14];

  const CardButton = ({ num, color }: { num: CardNumber; color: 'red' | 'blue' }) => {
    const isSelected = selectedNumbers.has(num);
    const bgColor = color === 'red' ? 'bg-red-900' : 'bg-blue-900';
    const borderColor = color === 'red' ? 'border-amber-600' : 'border-amber-600';

    return (
      <button
        key={num}
        onClick={() => onCardClick(num)}
        disabled={isSelected}
        className={`
          aspect-square rounded-sm text-5xl font-serif font-bold
          transition-all duration-200
          flex items-center justify-center
          border-2
          ${
            isSelected
              ? 'bg-gray-500 text-gray-700 opacity-50 border-gray-500 cursor-not-allowed'
              : `${bgColor} ${borderColor} text-amber-100 hover:bg-opacity-90 hover:shadow-lg cursor-pointer`
          }
        `}
      >
        <span className={isSelected ? 'line-through' : ''}>
          {num}
        </span>
      </button>
    );
  };

  return (
    <div className="min-h-screen w-full bg-gray-950 flex flex-col justify-between p-6 sm:p-8">
      {/* Title */}
      <div className="text-center pb-4 sm:pb-6">
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-amber-100 tracking-wide">
          {eventName}
        </h1>
      </div>

      {/* Cards Container */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6 sm:gap-8">
        {/* Top Row - Deep Red */}
        <div className="flex gap-4 sm:gap-6 w-full justify-center">
          {topRow.map((num) => (
            <CardButton key={num} num={num} color="red" />
          ))}
        </div>

        {/* Bottom Row - Deep Blue */}
        <div className="flex gap-4 sm:gap-6 w-full justify-center">
          {bottomRow.map((num) => (
            <CardButton key={num} num={num} color="blue" />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pt-4">
        <p className="text-sm sm:text-base text-amber-100 opacity-75 font-serif">
          Select a card to begin
        </p>
      </div>
    </div>
  );
}
