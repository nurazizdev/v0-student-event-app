'use client';

import { useState } from 'react';
import { HomeView } from '@/components/home-view';
import { QuestionView } from '@/components/question-view';
import { Card } from '@/lib/questions-data';

interface CardKey {
  bosqich: 1 | 2;
  number: 1 | 2 | 3 | 4 | 5 | 6 | 7;
}

export default function Home() {
  const [currentCard, setCurrentCard] = useState<CardKey | null>(null);
  const [selectedCards, setSelectedCards] = useState<Set<string>>(new Set());
  const [eventName] = useState("Saxovat O'zbekiston J/X - Kitobxonlik tanlov");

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

  return (
    <main className="min-h-screen w-full bg-background">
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
