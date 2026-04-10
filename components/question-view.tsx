'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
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

/** Roman numerals for the pocket watch */
const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

/** Gothic Pocket Watch Countdown Timer */
function GothicTimer({ 
  isActive, 
  isBlue,
  questionIndex,
}: { 
  isActive: boolean; 
  isBlue: boolean;
  questionIndex: number;
}) {
  const [timeLeft, setTimeLeft] = useState(10);
  const [isExpired, setIsExpired] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const hasStartedRef = useRef(false);

  const accent = isBlue ? '#3b82f6' : '#ef4444';
  const goldPrimary = '#c8960c';
  const goldLight = '#e8c96a';

  // Reset timer when question changes or becomes active
  useEffect(() => {
    if (isActive && !hasStartedRef.current) {
      hasStartedRef.current = true;
      setTimeLeft(10);
      setIsExpired(false);

      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            setIsExpired(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive]);

  // Reset when question index changes
  useEffect(() => {
    hasStartedRef.current = false;
    setTimeLeft(10);
    setIsExpired(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [questionIndex]);

  const progress = timeLeft / 10;
  const circumference = 2 * Math.PI * 68; // radius 68
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <motion.div
      className="relative flex items-center justify-center flex-shrink-0"
      style={{
        width: 'clamp(120px, 14vw, 180px)',
        height: 'clamp(120px, 14vw, 180px)',
      }}
      animate={isExpired ? { 
        boxShadow: ['0 0 20px rgba(220,38,38,0.3)', '0 0 40px rgba(220,38,38,0.6)', '0 0 20px rgba(220,38,38,0.3)']
      } : {}}
      transition={isExpired ? { repeat: Infinity, duration: 1.5 } : {}}
    >
      {/* Outer ornate ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `
            radial-gradient(circle at 30% 30%, ${goldLight}22, transparent 50%),
            linear-gradient(135deg, #2a2218 0%, #1a1510 50%, #0d0a08 100%)
          `,
          border: `3px solid ${goldPrimary}`,
          boxShadow: `
            0 0 30px rgba(200,150,12,0.25),
            inset 0 0 20px rgba(0,0,0,0.8),
            inset 2px 2px 4px rgba(255,255,255,0.05)
          `,
        }}
      />

      {/* Inner decorative ring */}
      <div
        className="absolute rounded-full"
        style={{
          inset: '8px',
          border: `1px solid ${goldPrimary}66`,
        }}
      />

      {/* Progress ring SVG */}
      <svg
        className="absolute"
        style={{
          width: '100%',
          height: '100%',
          transform: 'rotate(-90deg)',
        }}
        viewBox="0 0 160 160"
      >
        {/* Background track */}
        <circle
          cx="80"
          cy="80"
          r="68"
          fill="none"
          stroke={`${goldPrimary}22`}
          strokeWidth="4"
        />
        {/* Progress arc */}
        <motion.circle
          cx="80"
          cy="80"
          r="68"
          fill="none"
          stroke={isExpired ? '#dc2626' : goldPrimary}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.3, ease: 'linear' }}
          style={{
            filter: isExpired ? 'drop-shadow(0 0 8px #dc2626)' : `drop-shadow(0 0 4px ${goldPrimary})`,
          }}
        />
      </svg>

      {/* Roman numeral markers */}
      {ROMAN_NUMERALS.map((numeral, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const radius = 52;
        const x = 50 + radius * Math.cos(angle) * 0.65;
        const y = 50 + radius * Math.sin(angle) * 0.65;
        return (
          <span
            key={i}
            className="absolute font-serif"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: 'translate(-50%, -50%)',
              fontSize: 'clamp(0.4rem, 0.8vw, 0.6rem)',
              color: i === 0 ? goldLight : `${goldPrimary}88`,
              fontWeight: i === 0 ? 700 : 400,
            }}
          >
            {numeral}
          </span>
        );
      })}

      {/* Center time display */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.span
          className="font-serif font-black"
          style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            color: isExpired ? '#ef4444' : goldLight,
            textShadow: isExpired 
              ? '0 0 20px rgba(239,68,68,0.8)' 
              : `0 0 16px rgba(200,150,12,0.6)`,
            lineHeight: 1,
          }}
          animate={isExpired ? { scale: [1, 1.05, 1] } : {}}
          transition={isExpired ? { repeat: Infinity, duration: 0.8 } : {}}
        >
          {timeLeft}
        </motion.span>
        <span
          className="font-serif uppercase tracking-widest"
          style={{
            fontSize: 'clamp(0.4rem, 0.7vw, 0.55rem)',
            color: isExpired ? '#ef444488' : `${goldPrimary}aa`,
            letterSpacing: '0.15em',
          }}
        >
          {isExpired ? "Vaqt tugadi" : "soniya"}
        </span>
      </div>

      {/* Ornate top crown/loop */}
      <div
        className="absolute"
        style={{
          top: '-8px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '20px',
          height: '14px',
          background: `linear-gradient(to bottom, ${goldLight}, ${goldPrimary})`,
          borderRadius: '10px 10px 4px 4px',
          boxShadow: `0 2px 6px rgba(0,0,0,0.5)`,
        }}
      >
        <div
          className="absolute"
          style={{
            top: '3px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '10px',
            height: '6px',
            background: '#1a1510',
            borderRadius: '5px 5px 2px 2px',
          }}
        />
      </div>
    </motion.div>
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
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(-1);
  const isBlue = bosqich === 1;
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  // Track which question is currently in view using IntersectionObserver
  useEffect(() => {
    if (!card) return;

    const observers: IntersectionObserver[] = [];

    sectionRefs.current.forEach((section, index) => {
      if (!section) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
              setActiveQuestionIndex(index);
            }
          });
        },
        { threshold: 0.5 }
      );

      observer.observe(section);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [card]);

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
            Yopish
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
          ref={(el) => { sectionRefs.current[qIndex] = el; }}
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
            {/* Gothic Timer + Question text */}
            <div className="flex flex-col items-center gap-8">
              <GothicTimer 
                isActive={activeQuestionIndex === qIndex} 
                isBlue={isBlue} 
                questionIndex={qIndex}
              />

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
