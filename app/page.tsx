'use client';

import { useState, useEffect } from 'react';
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

  const handleCardClick = (bosqich: 1 | 2, number: 1 | 2 | 3 | 4 | 5 | 6 | 7) => {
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

  // Always scroll to top when opening or closing a book
  useEffect(() => {
    const el = document.getElementById('snap-container');
    if (el) el.scrollTop = 0;
  }, [currentCard]);

  return (
    <main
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
