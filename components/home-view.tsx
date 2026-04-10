'use client';

import { motion } from 'framer-motion';
import { BookSpineCard } from './book-spine-card';

interface HomeViewProps {
  eventName: string;
  selectedCards: Set<string>;
  onCardClick: (bosqich: 1 | 2, number: 1 | 2 | 3 | 4 | 5 | 6 | 7) => void;
}

const SECTION_STYLE: React.CSSProperties = {
  scrollSnapAlign: 'start',
  scrollSnapStop: 'always',
};

const BG = 'linear-gradient(160deg, #100d0a 0%, #1c1710 55%, #100d0a 100%)';

/** Shared vignette overlay */
function Vignette() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-20"
      style={{
        background: `radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(0,0,0,0.82) 100%)`,
      }}
    />
  );
}

/** Decorative horizontal rule */
function GoldRule() {
  return (
    <div className="flex items-center justify-center gap-5 w-full max-w-lg">
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, #c8960c)' }} />
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 1L11 7H17L12 11L14 17L9 13L4 17L6 11L1 7H7L9 1Z" fill="#c8960c" />
      </svg>
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, #c8960c)' }} />
    </div>
  );
}

const staggerChildren = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function HomeView({ eventName, selectedCards, onCardClick }: HomeViewProps) {
  return (
    <div style={{ background: BG }}>
      <Vignette />

      {/* ── SECTION 1: Hero ─────────────────────────────────────── */}
      <section
        className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden px-8"
        style={SECTION_STYLE}
      >
        {/* Candlelight radial glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 70% 60% at 50% 55%, rgba(184,134,11,0.13) 0%, transparent 100%)`,
          }}
        />

        <motion.div
          className="relative z-10 flex flex-col items-center gap-8 text-center"
          variants={staggerChildren}
          initial="hidden"
          animate="visible"
        >
          {/* Quill icon */}
          <motion.div variants={fadeUp}>
            <svg
              viewBox="0 0 48 48"
              className="mx-auto"
              style={{ width: 'clamp(52px, 6vw, 80px)', height: 'clamp(52px, 6vw, 80px)' }}
              fill="none"
            >
              <path
                d="M6 42C6 42 14 32 24 28C34 24 42 6 42 6C42 6 38 24 28 30C18 36 10 46 6 42Z"
                stroke="#c8960c"
                strokeWidth="2"
                fill="rgba(200,150,12,0.12)"
              />
              <path d="M24 28L18 38" stroke="#c8960c" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </motion.div>

          {/* Main title with gold foil */}
          <motion.h1
            variants={fadeUp}
            className="font-serif font-black tracking-widest text-balance"
            style={{
              fontSize: 'clamp(2.8rem, 7vw, 6.5rem)',
              letterSpacing: '0.12em',
              background: 'linear-gradient(135deg, #e8c96a 0%, #f5e6a3 30%, #c8960c 55%, #f0d882 75%, #b8820a 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 2px 12px rgba(200,150,12,0.35))',
            }}
          >
            {eventName}
          </motion.h1>

          <motion.div variants={fadeUp}>
            <GoldRule />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="font-serif font-light italic"
            style={{
              fontSize: 'clamp(1rem, 2.2vw, 1.6rem)',
              color: '#d4b896',
              letterSpacing: '0.06em',
            }}
          >
            &ldquo;Kitob o&apos;qigan el — jaholatni yengadi!&rdquo;
          </motion.p>

          {/* Scroll hint */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center gap-2 mt-4"
            style={{ color: '#7a6040', fontSize: '0.8rem', letterSpacing: '0.2em' }}
          >
            <span className="uppercase tracking-widest" style={{ fontSize: 'clamp(0.6rem, 1vw, 0.8rem)' }}>
              Pastga aylantiring
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 7L10 13L16 7" stroke="#c8960c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── SECTION 2: I·BOSQICH Blue Books ─────────────────────── */}
      <section
        className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden px-6"
        style={SECTION_STYLE}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% 60%, rgba(30,58,138,0.18) 0%, transparent 100%)`,
          }}
        />

        <motion.div
          className="relative z-10 flex flex-col items-center gap-12 w-full"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Stage label */}
          <div className="flex flex-col items-center gap-4">
            <p
              className="font-serif uppercase tracking-widest"
              style={{ fontSize: 'clamp(0.65rem, 1.2vw, 0.9rem)', color: '#7a9acc', letterSpacing: '0.35em' }}
            >
              Birinchi bosqich
            </p>
            <h2
              className="font-serif font-black text-center"
              style={{
                fontSize: 'clamp(2.2rem, 5.5vw, 5rem)',
                letterSpacing: '0.12em',
                background: 'linear-gradient(135deg, #93c5fd 0%, #e0efff 40%, #3b82f6 70%, #bfdbfe 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 2px 16px rgba(59,130,246,0.4))',
              }}
            >
              I &bull; BOSQICH
            </h2>
            <GoldRule />
          </div>

          {/* Books row */}
          <motion.div
            className="flex items-end justify-center gap-3 flex-wrap"
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
              <motion.div key={`1-${num}`} variants={fadeUp}>
                <BookSpineCard
                  bosqich={1}
                  number={num as 1 | 2 | 3 | 4 | 5 | 6 | 7}
                  isSelected={selectedCards.has(`1-${num}`)}
                  onClick={() => onCardClick(1, num as 1 | 2 | 3 | 4 | 5 | 6 | 7)}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Shelf plank */}
          <div
            className="w-full max-w-4xl h-3 rounded-full"
            style={{
              background: 'linear-gradient(to bottom, #5c3d1e, #2d1a08)',
              boxShadow: '0 6px 20px rgba(0,0,0,0.7)',
            }}
          />
        </motion.div>
      </section>

      {/* ── SECTION 3: II·BOSQICH Red Books ─────────────────────── */}
      <section
        className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden px-6"
        style={SECTION_STYLE}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% 60%, rgba(153,27,27,0.2) 0%, transparent 100%)`,
          }}
        />

        <motion.div
          className="relative z-10 flex flex-col items-center gap-12 w-full"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Stage label */}
          <div className="flex flex-col items-center gap-4">
            <p
              className="font-serif uppercase tracking-widest"
              style={{ fontSize: 'clamp(0.65rem, 1.2vw, 0.9rem)', color: '#f87171', letterSpacing: '0.35em' }}
            >
              Ikkinchi bosqich
            </p>
            <h2
              className="font-serif font-black text-center"
              style={{
                fontSize: 'clamp(2.2rem, 5.5vw, 5rem)',
                letterSpacing: '0.12em',
                background: 'linear-gradient(135deg, #fca5a5 0%, #fff0f0 40%, #ef4444 70%, #fecaca 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 2px 16px rgba(239,68,68,0.4))',
              }}
            >
              II &bull; BOSQICH
            </h2>
            <GoldRule />
          </div>

          {/* Books row */}
          <motion.div
            className="flex items-end justify-center gap-3 flex-wrap"
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
              <motion.div key={`2-${num}`} variants={fadeUp}>
                <BookSpineCard
                  bosqich={2}
                  number={num as 1 | 2 | 3 | 4 | 5 | 6 | 7}
                  isSelected={selectedCards.has(`2-${num}`)}
                  onClick={() => onCardClick(2, num as 1 | 2 | 3 | 4 | 5 | 6 | 7)}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Shelf plank */}
          <div
            className="w-full max-w-4xl h-3 rounded-full"
            style={{
              background: 'linear-gradient(to bottom, #5c3d1e, #2d1a08)',
              boxShadow: '0 6px 20px rgba(0,0,0,0.7)',
            }}
          />
        </motion.div>
      </section>
    </div>
  );
}
