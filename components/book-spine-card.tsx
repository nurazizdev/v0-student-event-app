'use client';

interface BookSpineCardProps {
  bosqich: 1 | 2;
  number: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  isSelected: boolean;
  onClick: () => void;
}

export function BookSpineCard({ bosqich, number, isSelected, onClick }: BookSpineCardProps) {
  const isBlue = bosqich === 1;

  return (
    <button
      onClick={onClick}
      disabled={isSelected}
      className={`
        relative h-80 w-32 cursor-pointer transition-all duration-500 transform
        ${isSelected ? 'opacity-40 cursor-not-allowed' : 'hover:scale-125 hover:-translate-y-4'}
        focus:outline-none
        group
      `}
    >
      {/* 3D perspective with depth */}
      <div className="relative w-full h-full" style={{ perspective: '1200px' }}>
        {/* Shadow/depth layer */}
        <div
          className={`
            absolute inset-0 rounded-lg opacity-60 blur-xl
            ${isBlue ? 'bg-blue-900' : 'bg-red-900'}
          `}
        ></div>

        {/* Main spine with enhanced 3D effect */}
        <div
          className={`
            absolute inset-0 rounded-lg shadow-2xl border-2
            transition-all duration-500
            flex flex-col items-center justify-between p-3
            overflow-hidden
            ${
              isBlue
                ? 'bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 border-amber-700'
                : 'bg-gradient-to-br from-red-950 via-red-900 to-red-950 border-amber-700'
            }
          `}
        >
          {/* Cracked leather texture overlay */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(45deg, transparent 48%, rgba(0,0,0,0.3) 49%, rgba(0,0,0,0.3) 51%, transparent 52%),
                linear-gradient(-45deg, transparent 48%, rgba(0,0,0,0.3) 49%, rgba(0,0,0,0.3) 51%, transparent 52%),
                linear-gradient(25deg, transparent 48%, rgba(255,255,255,0.1) 49%, rgba(255,255,255,0.1) 51%, transparent 52%)
              `,
              backgroundSize: '80px 80px, 80px 80px, 120px 120px',
            }}
          ></div>

          {/* Top gold-leaf decorative band */}
          <div className="w-full h-2 bg-gradient-to-r from-amber-900 via-amber-600 to-amber-900 rounded-full shadow-lg"></div>

          {/* Number with cinematic glow effect */}
          <div className="text-center flex-1 flex items-center justify-center relative z-10">
            <div
              className={`
                absolute inset-0 rounded-full opacity-20 blur-2xl
                ${isBlue ? 'bg-blue-400' : 'bg-red-400'}
              `}
            ></div>
            <span
              className={`
                text-7xl font-serif font-black tracking-tighter
                drop-shadow-lg
                ${isSelected ? 'line-through text-gray-600' : 'text-amber-100'}
              `}
            >
              {number}
            </span>
          </div>

          {/* Bottom gold-leaf decorative band */}
          <div className="w-full h-2 bg-gradient-to-r from-amber-900 via-amber-600 to-amber-900 rounded-full shadow-lg"></div>

          {/* Ornate filigree corners - larger and more prominent */}
          <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-amber-600 opacity-80"></div>
          <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-amber-600 opacity-80"></div>
          <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-amber-600 opacity-80"></div>
          <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-amber-600 opacity-80"></div>

          {/* Left spine shadow for 3D depth */}
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-black/60 via-black/30 to-transparent rounded-l-lg"></div>

          {/* Right spine highlight */}
          <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-l from-white/10 to-transparent rounded-r-lg"></div>

          {/* Top highlight for light reflection */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-b from-white/15 to-transparent rounded-t-lg"></div>
        </div>

        {/* Enhanced candlelight glow on hover */}
        {!isSelected && (
          <div
            className={`
              absolute inset-0 rounded-lg opacity-0 group-hover:opacity-40
              transition-opacity duration-300 blur-xl
              ${isBlue ? 'bg-blue-400' : 'bg-red-400'}
            `}
          ></div>
        )}
      </div>
    </button>
  );
}
