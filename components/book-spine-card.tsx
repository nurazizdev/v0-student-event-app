'use client';

interface BookSpineCardProps {
  bosqich: 1 | 2;
  number: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  isSelected: boolean;
  onClick: () => void;
}

export function BookSpineCard({ bosqich, number, isSelected, onClick }: BookSpineCardProps) {
  const isBlue = bosqich === 1;
  const isRed = bosqich === 2;

  return (
    <button
      onClick={onClick}
      disabled={isSelected}
      className={`
        relative h-56 w-24 cursor-pointer transition-all duration-300 transform hover:scale-110
        ${isSelected ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-2xl hover:-translate-y-2'}
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-amber-600
      `}
    >
      {/* Main spine */}
      <div
        className={`
          absolute inset-0 rounded-sm shadow-lg border-2
          transition-all duration-300
          flex flex-col items-center justify-between p-2
          ${
            isBlue
              ? 'bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 border-amber-700'
              : 'bg-gradient-to-r from-red-950 via-red-900 to-red-950 border-amber-700'
          }
          ${isSelected ? 'opacity-40' : ''}
        `}
      >
        {/* Top decorative element */}
        <div className="w-full h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>

        {/* Number */}
        <div className="text-center flex-1 flex items-center justify-center">
          <span
            className={`
              text-4xl font-serif font-bold
              ${isSelected ? 'line-through text-gray-500' : 'text-amber-100'}
            `}
          >
            {number}
          </span>
        </div>

        {/* Decorative filigree corners */}
        <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-amber-600 opacity-70"></div>
        <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-amber-600 opacity-70"></div>
        <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-amber-600 opacity-70"></div>
        <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-amber-600 opacity-70"></div>

        {/* Bottom decorative element */}
        <div className="w-full h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>

        {/* Ribbed spine texture */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-r from-black/50 to-transparent"></div>
        <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-l from-black/30 to-transparent"></div>
      </div>

      {/* Shine effect on hover */}
      {!isSelected && (
        <div
          className="
            absolute inset-0 rounded-sm bg-gradient-to-b from-white/5 via-transparent to-transparent
            opacity-0 group-hover:opacity-100 transition-opacity duration-300
          "
        ></div>
      )}
    </button>
  );
}
