'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

interface BookSpineCardProps {
  bosqich: 1 | 2;
  number: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  isSelected: boolean;
  onClick: () => void;
}

export function BookSpineCard({ bosqich, number, isSelected, onClick }: BookSpineCardProps) {
  const isBlue = bosqich === 1;
  const ref = useRef<HTMLButtonElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-1, 1], [12, -12]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-1, 1], [-14, 14]), { stiffness: 300, damping: 30 });
  const glowX = useTransform(x, [-1, 1], ['0%', '100%']);
  const glowY = useTransform(y, [-1, 1], ['0%', '100%']);

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (isSelected) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(cx * 2);
    y.set(cy * 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const baseColor = isBlue
    ? { from: '#0f1f3d', mid: '#1a3a6e', to: '#0a1526', border: '#1e3a8a', accent: '#3b82f6' }
    : { from: '#3d0f0f', mid: '#6e1a1a', to: '#260a0a', border: '#991b1b', accent: '#ef4444' };

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      disabled={isSelected}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative focus:outline-none group"
      style={{
        width: 'clamp(72px, 8vw, 112px)',
        height: 'clamp(200px, 22vw, 320px)',
        perspective: '1000px',
        cursor: isSelected ? 'not-allowed' : 'pointer',
        opacity: isSelected ? 0.35 : 1,
      }}
      whileHover={isSelected ? {} : { y: -16, scale: 1.06 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{
          rotateX: isSelected ? 0 : rotateX,
          rotateY: isSelected ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Ambient glow behind book */}
        <motion.div
          className="absolute -inset-3 rounded-xl blur-2xl"
          style={{
            background: `radial-gradient(ellipse at center, ${baseColor.accent}55, transparent 70%)`,
            opacity: isSelected ? 0 : undefined,
          }}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 0.7 }}
          transition={{ duration: 0.3 }}
        />

        {/* Main book spine */}
        <div
          className="absolute inset-0 rounded-md overflow-hidden"
          style={{
            background: `linear-gradient(160deg, ${baseColor.from} 0%, ${baseColor.mid} 50%, ${baseColor.to} 100%)`,
            border: `1.5px solid ${baseColor.border}`,
            boxShadow: `
              inset 2px 0 6px rgba(255,255,255,0.06),
              inset -2px 0 8px rgba(0,0,0,0.5),
              4px 8px 24px rgba(0,0,0,0.7)
            `,
          }}
        >
          {/* Leather grain texture */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                repeating-linear-gradient(
                  0deg,
                  transparent,
                  transparent 3px,
                  rgba(0,0,0,0.15) 3px,
                  rgba(0,0,0,0.15) 4px
                ),
                repeating-linear-gradient(
                  90deg,
                  transparent,
                  transparent 6px,
                  rgba(255,255,255,0.03) 6px,
                  rgba(255,255,255,0.03) 7px
                )
              `,
            }}
          />

          {/* Top gold band */}
          <div
            className="absolute top-0 left-0 right-0 h-5"
            style={{
              background: `linear-gradient(to bottom, #c8960c, #8b6508, #c8960c)`,
              boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
            }}
          />

          {/* Bottom gold band */}
          <div
            className="absolute bottom-0 left-0 right-0 h-5"
            style={{
              background: `linear-gradient(to top, #c8960c, #8b6508, #c8960c)`,
              boxShadow: '0 -2px 6px rgba(0,0,0,0.5)',
            }}
          />

          {/* Left spine shadow */}
          <div className="absolute left-0 top-0 bottom-0 w-3"
            style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.6), transparent)' }}
          />

          {/* Shine / specular highlight — follows mouse */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(255,255,255,0.08) 0%, transparent 60%)`,
            }}
          />

          {/* Number */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="font-serif font-black select-none"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                color: isSelected ? '#555' : '#f5e6c0',
                textDecoration: isSelected ? 'line-through' : 'none',
                textShadow: isSelected ? 'none' : '0 0 20px rgba(200,150,12,0.6), 0 2px 4px rgba(0,0,0,0.8)',
                letterSpacing: '-0.02em',
              }}
            >
              {number}
            </span>
          </div>

          {/* Filigree corners */}
          {(['top-5 left-1', 'top-5 right-1', 'bottom-5 left-1', 'bottom-5 right-1'] as const).map((pos, i) => (
            <div
              key={i}
              className={`absolute w-3 h-3 ${pos}`}
              style={{
                borderTop: i < 2 ? '1px solid #c8960c' : undefined,
                borderBottom: i >= 2 ? '1px solid #c8960c' : undefined,
                borderLeft: i % 2 === 0 ? '1px solid #c8960c' : undefined,
                borderRight: i % 2 === 1 ? '1px solid #c8960c' : undefined,
                opacity: 0.7,
              }}
            />
          ))}
        </div>
      </motion.div>
    </motion.button>
  );
}
