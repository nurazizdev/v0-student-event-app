'use client';

import { useState, useEffect, useRef } from 'react';
import { HomeView } from '@/components/home-view';
import { QuestionView } from '@/components/question-view';

interface CardKey {
  bosqich: 1 | 2;
  number: 1 | 2 | 3 | 4 | 5 | 6 | 7;
}

export default function Home() {
  const [currentCard, setCurrentCard] = useState<CardKey | null>(null);
  const [selectedCards, setSelectedCards] = useState<Set<string>>(new Set());
  const [eventName] = useState("Kitobxonlik tanlovi");
  // Track which section to return to (0=hero, 1=bosqich1, 2=bosqich2)
  const [returnToSection, setReturnToSection] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleCardClick = (bosqich: 1 | 2, number: 1 | 2 | 3 | 4 | 5 | 6 | 7) => {
    // Store which section (bosqich) to return to
    setReturnToSection(bosqich); // 1 or 2
    setCurrentCard({ bosqich, number });
  };

  const handleBack = () => {
    setCurrentCard(null);
  };

  const handleDone = () => {
    // Mark the card as selected
    if (currentCard) {
      const key = `${currentCard.bosqich}-${currentCard.number}`;
      const newSelected = new Set(selectedCards);
      newSelected.add(key);
      setSelectedCards(newSelected);
    }
    setCurrentCard(null);
  };

  // Handle scroll positioning
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (currentCard !== null) {
      // Opening a book - scroll to top immediately (no animation)
      el.style.scrollBehavior = 'auto';
      el.scrollTop = 0;
      // Re-enable smooth scrolling after a tick
      requestAnimationFrame(() => {
        el.style.scrollBehavior = 'smooth';
      });
    } else if (returnToSection > 0) {
      // Returning from a book - scroll to the correct section
      // Use instant scroll to avoid flickering through hero
      el.style.scrollBehavior = 'auto';
      const sectionHeight = window.innerHeight;
      el.scrollTop = returnToSection * sectionHeight;
      // Re-enable smooth scrolling after positioning
      requestAnimationFrame(() => {
        el.style.scrollBehavior = 'smooth';
      });
    }
  }, [currentCard, returnToSection]);

  return (
    <main
      ref={containerRef}
      id="snap-container"
      className="w-full h-full bg-background"
      style={{
        overflowY: 'scroll',
        scrollSnapType: 'y mandatory',
        scrollBehavior: 'smooth',
      }}
    >
      {currentCard === null ? (
        <HomeView
          eventName={eventName}
          selectedCards={selectedCards}
          onCardClick={handleCardClick}
        />
      ) : (
        <QuestionView
          bosqich={currentCard.bosqich}
          cardNumber={currentCard.number}
          onBack={handleBack}
          onDone={handleDone}
        />
      )}
    </main>
  );
}
