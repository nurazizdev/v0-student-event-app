'use client';

interface HomeViewProps {
  eventName: string;
  selectedCards: Set<string>;
  onCardClick: (bosqich: 1 | 2, number: 1 | 2 | 3 | 4 | 5 | 6 | 7) => void;
}

export function HomeView({ eventName, selectedCards, onCardClick }: HomeViewProps) {
  const CardButton = ({
    bosqich,
    num,
    color
  }: {
    bosqich: 1 | 2;
    num: 1 | 2 | 3 | 4 | 5 | 6 | 7;
    color: 'blue' | 'red';
  }) => {
    const key = `${bosqich}-${num}`;
    const isSelected = selectedCards.has(key);
    const bgColor = color === 'red' ? 'bg-red-950' : 'bg-blue-900';

    return (
      <button
        onClick={() => onCardClick(bosqich, num)}
        disabled={isSelected}
        className={`
          w-32 h-40 rounded-lg text-6xl font-serif font-bold
          transition-all duration-200
          flex items-center justify-center
          border-4 border-amber-600
          ${
            isSelected
              ? 'bg-gray-600 text-gray-700 opacity-50 border-gray-500 cursor-not-allowed'
              : `${bgColor} text-amber-50 hover:shadow-xl hover:border-amber-400 cursor-pointer`
          }
        `}
      >
        <span className={isSelected ? 'line-through' : ''}>{num}</span>
      </button>
    );
  };

  return (
    <div className="min-h-screen w-full bg-gray-950 flex flex-col p-8">
      {/* Header with decorative elements */}
      <div className="text-center pb-12">
        <div className="flex items-center justify-center gap-4 mb-4">
          <svg
            className="w-16 h-16 text-amber-600"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M4 6h16v2H4V6m0 5h16v2H4v-2m0 5h16v2H4v-2M3 20h18v2H3v-2z" />
          </svg>
        </div>
        <h1 className="text-6xl font-serif font-bold text-amber-50 tracking-wider mb-2">
          {eventName}
        </h1>
        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto"></div>
      </div>

      {/* Cards Container */}
      <div className="flex-1 flex flex-col items-center justify-center gap-16">
        {/* 1-BOSQICH (Blue) */}
        <div className="w-full">
          <div className="text-center mb-8">
            <p className="text-3xl font-serif font-bold text-amber-600 tracking-widest">
              1 - BOSQICH
            </p>
          </div>
          <div className="flex gap-6 justify-center flex-wrap">
            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
              <CardButton
                key={num}
                bosqich={1}
                num={num as 1 | 2 | 3 | 4 | 5 | 6 | 7}
                color="blue"
              />
            ))}
          </div>
        </div>

        {/* 2-BOSQICH (Red) */}
        <div className="w-full">
          <div className="text-center mb-8">
            <p className="text-3xl font-serif font-bold text-amber-600 tracking-widest">
              2 - BOSQICH
            </p>
          </div>
          <div className="flex gap-6 justify-center flex-wrap">
            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
              <CardButton
                key={num}
                bosqich={2}
                num={num as 1 | 2 | 3 | 4 | 5 | 6 | 7}
                color="red"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pt-8">
        <p className="text-amber-100 opacity-70 font-serif text-lg">
          Select a card to discover
        </p>
      </div>
    </div>
  );
}
