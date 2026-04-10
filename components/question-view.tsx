'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { questionsData } from '@/lib/questions-data';

interface QuestionViewProps {
  bosqich: 1 | 2;
  cardNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  onBack: () => void;
  onDone: () => void;
}

const SECTION_STYLE: React.CSSProperties = {
  scrollSnapAlign: 'start',
  scrollSnapStop: 'always',
};

const BG = 'linear-gradient(160deg, #100d0a 0%, #1c1710 55%, #100d0a 100%)';

const pageEnter = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

/** Illuminated manuscript number seal */
function QuestionSeal({ index, isBlue }: { index: number; isBlue: boolean }) {
  const accent = isBlue ? '#3b82f6' : '#ef4444';
  const glow = isBlue ? 'rgba(59,130,246,0.4)' : 'rgba(239,68,68,0.4)';
  return (
    <div
      className="relative flex items-center justify-center flex-shrink-0"
      style={{
        width: 'clamp(56px, 7vw, 90px)',
        height: 'clamp(56px, 7vw, 90px)',
        borderRadius: '50%',
        background: `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.12), rgba(0,0,0,0.6))`,
        border: `2px solid ${accent}`,
        boxShadow: `0 0 24px ${glow}, inset 0 0 12px rgba(0,0,0,0.5)`,
      }}
    >
      {/* Inner ring */}
      <div
        className="absolute rounded-full"
        style={{
          inset: '5px',
          border: `1px solid ${accent}55`,
        }}
      />
      <span
        className="font-serif font-black relative z-10"
        style={{
          fontSize: 'clamp(1.6rem, 3.5vw, 3rem)',
          color: '#f5e6c0',
          textShadow: `0 0 14px ${glow}`,
        }}
      >
        {index + 1}
      </span>
    </div>
  );
}

/** Illuminated wax-seal selection button */
function WaxSeal({
  num,
  selected,
  isBlue,
  onClick,
}: {
  num: number;
  selected: boolean;
  isBlue: boolean;
  onClick: () => void;
}) {
  const accentActive = isBlue ? '#3b82f6' : '#dc2626';
  const accentIdle = '#c8960c';

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.12, y: -4 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className="relative focus:outline-none"
      style={{
        width: 'clamp(72px, 9vw, 120px)',
        height: 'clamp(72px, 9vw, 120px)',
      }}
    >
      {/* Outer glow when selected */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="glow"
            className="absolute -inset-3 rounded-full blur-xl pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            style={{ background: `radial-gradient(circle, ${accentActive}88, transparent 70%)` }}
          />
        )}
      </AnimatePresence>

      {/* Wax seal body - hexagonal-ish via clip-path */}
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{
          clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
          background: selected
            ? `radial-gradient(circle at 35% 35%, ${accentActive}cc, ${accentActive}88)`
            : `radial-gradient(circle at 35% 35%, #8b6508cc, #4a3204aa)`,
          boxShadow: selected
            ? `0 4px 20px ${accentActive}88`
            : '0 4px 16px rgba(0,0,0,0.6)',
          transition: 'background 0.3s',
        }}
      >
        {/* Inner texture */}
        <div
          className="absolute inset-0"
          style={{
            clipPath: 'inherit',
            backgroundImage: `repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 4px, rgba(0,0,0,0.08) 5px)`,
          }}
        />
        {/* Center ring */}
        <div
          className="absolute rounded-full border"
          style={{
            width: '55%',
            height: '55%',
            borderColor: selected ? `${accentActive}99` : `${accentIdle}66`,
          }}
        />
        <span
          className="font-serif font-black relative z-10"
          style={{
            fontSize: 'clamp(1.4rem, 3vw, 2.4rem)',
            color: selected ? '#fff' : '#f5e6c0',
            textShadow: selected ? `0 0 12px ${accentActive}` : '0 1px 4px rgba(0,0,0,0.8)',
          }}
        >
          {num}
        </span>
      </div>
    </motion.button>
  );
}

export function QuestionView({ bosqich, cardNumber, onBack, onDone }: QuestionViewProps) {
  const card = questionsData.find((c) => c.bosqich === bosqich && c.number === cardNumber);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const isBlue = bosqich === 1;

  if (!card) {
    return (
      <div className="w-full h-screen flex items-center justify-center" style={{ background: BG }}>
        <p className="font-serif text-2xl text-amber-100">Karta topilmadi</p>
      </div>
    );
  }

  const accentColor = isBlue ? '#3b82f6' : '#ef4444';
  const accentGlow = isBlue ? 'rgba(59,130,246,0.3)' : 'rgba(239,68,68,0.3)';

  return (
    <div style={{ background: BG }}>
      {/* Vignette */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-20"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(0,0,0,0.82) 100%)`,
        }}
      />

      {/* Ambient colour wash */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `radial-gradient(ellipse 70% 50% at 50% 50%, ${accentGlow} 0%, transparent 100%)`,
        }}
      />

      {/* ── SECTION 1: Book Title ──────────────────────────────── */}
      <section
        className="relative z-10 w-full h-screen flex flex-col overflow-hidden"
        style={SECTION_STYLE}
      >
        {/* Back button */}
        <div className="flex-shrink-0 pt-8 px-10">
          <motion.button
            onClick={onBack}
            className="font-serif font-light flex items-center gap-3 focus:outline-none"
            style={{
              color: '#a0856a',
              fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)',
              letterSpacing: '0.1em',
            }}
            whileHover={{ color: '#d4b896', x: -4 }}
            transition={{ duration: 0.2 }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Orqaga qaytish
          </motion.button>
        </div>

        {/* Centered book title */}
        <div className="flex-1 flex items-center justify-center px-8">
          <motion.div
            variants={pageEnter}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-8 text-center"
          >
            {/* Decorative top ornament */}
            <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
              <path d="M0 12H24M36 12H60" stroke="#c8960c" strokeWidth="1" />
              <path d="M28 4L30 12L32 4L30 1L28 4Z" fill="#c8960c" />
              <circle cx="30" cy="16" r="2" fill="#c8960c" fillOpacity="0.6" />
            </svg>

            <p
              className="font-serif uppercase tracking-widest"
              style={{
                fontSize: 'clamp(0.65rem, 1.2vw, 0.9rem)',
                color: accentColor,
                letterSpacing: '0.35em',
              }}
            >
              {isBlue ? 'I · Bosqich' : 'II · Bosqich'} — Kitob №{cardNumber}
            </p>

            <h1
              className="font-serif font-black text-balance"
              style={{
                fontSize: 'clamp(2rem, 5.5vw, 5.5rem)',
                lineHeight: 1.15,
                letterSpacing: '0.04em',
                background: 'linear-gradient(135deg, #e8c96a 0%, #f5e6a3 30%, #c8960c 55%, #f0d882 80%, #b8820a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 2px 16px rgba(200,150,12,0.4))',
                maxWidth: '80vw',
              }}
            >
              {card.bookName}
            </h1>

            {/* Ornate border frame lines */}
            <div className="flex items-center gap-5 w-full justify-center">
              <div className="h-px flex-1" style={{ maxWidth: '160px', background: `linear-gradient(to right, transparent, ${accentColor})` }} />
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="3" fill={accentColor} fillOpacity="0.6" />
                <circle cx="7" cy="7" r="6" stroke={accentColor} strokeWidth="0.8" />
              </svg>
              <div className="h-px flex-1" style={{ maxWidth: '160px', background: `linear-gradient(to left, transparent, ${accentColor})` }} />
            </div>

            {/* Scroll hint */}
            <motion.div
              className="flex flex-col items-center gap-2 mt-2"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              style={{ color: '#7a6040' }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 7L10 13L16 7" stroke="#c8960c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── QUESTION SECTIONS ─────────────────────────────────── */}
      {card.questions.map((question, qIndex) => (
        <section
          key={qIndex}
          className="relative z-10 w-full h-screen flex flex-col items-center justify-center overflow-hidden px-8"
          style={SECTION_STYLE}
        >
          <motion.div
            className="flex flex-col items-center gap-10 text-center w-full"
            style={{ maxWidth: '900px' }}
            variants={pageEnter}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Question seal + text */}
            <div className="flex flex-col items-center gap-8">
              <QuestionSeal index={qIndex} isBlue={isBlue} />

              {/* Illuminated manuscript frame */}
              <div
                className="relative px-10 py-8"
                style={{
                  border: `1px solid ${accentColor}44`,
                  borderRadius: '2px',
                  background: `linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0.3) 100%)`,
                  boxShadow: `0 0 40px rgba(0,0,0,0.5), inset 0 0 30px rgba(0,0,0,0.3)`,
                }}
              >
                {/* Corner ornaments */}
                {[
                  'top-0 left-0 border-t border-l',
                  'top-0 right-0 border-t border-r',
                  'bottom-0 left-0 border-b border-l',
                  'bottom-0 right-0 border-b border-r',
                ].map((cls, i) => (
                  <div
                    key={i}
                    className={`absolute w-5 h-5 ${cls}`}
                    style={{ borderColor: accentColor, opacity: 0.6 }}
                  />
                ))}

                <p
                  className="font-serif font-light"
                  style={{
                    fontSize: 'clamp(1.1rem, 2.8vw, 2.4rem)',
                    lineHeight: 1.55,
                    color: '#e8dcc8',
                    textAlign: 'center',
                  }}
                >
                  {question}
                </p>
              </div>
            </div>

            {/* Wax seal selection buttons */}
            <div className="flex items-center justify-center gap-8 flex-wrap">
              {[1, 2, 3].map((optionNum) => (
                <WaxSeal
                  key={optionNum}
                  num={optionNum}
                  selected={selectedAnswers[qIndex] === optionNum}
                  isBlue={isBlue}
                  onClick={() => {
                    const next = [...selectedAnswers];
                    next[qIndex] = optionNum;
                    setSelectedAnswers(next);
                  }}
                />
              ))}
            </div>
          </motion.div>
        </section>
      ))}

      {/* ── FINAL SECTION: Tayyor ─────────────────────────────── */}
      <section
        className="relative z-10 w-full h-screen flex flex-col items-center justify-center overflow-hidden gap-10"
        style={SECTION_STYLE}
      >
        <motion.div
          className="flex flex-col items-center gap-8"
          variants={pageEnter}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p
            className="font-serif font-light italic"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', color: '#a0856a', letterSpacing: '0.08em' }}
          >
            Barcha savollar ko&apos;rib chiqildi
          </p>

          <motion.button
            onClick={onDone}
            className="font-serif font-black tracking-widest focus:outline-none"
            style={{
              fontSize: 'clamp(1rem, 2.2vw, 1.6rem)',
              letterSpacing: '0.2em',
              color: '#100d0a',
              background: 'linear-gradient(135deg, #e8c96a 0%, #c8960c 50%, #e8c96a 100%)',
              border: 'none',
              padding: 'clamp(14px, 2vw, 22px) clamp(36px, 5vw, 72px)',
              borderRadius: '2px',
              boxShadow: '0 4px 24px rgba(200,150,12,0.4)',
            }}
            whileHover={{ scale: 1.05, boxShadow: '0 8px 36px rgba(200,150,12,0.6)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            TAYYOR
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}
