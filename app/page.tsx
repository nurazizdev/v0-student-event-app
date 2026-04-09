'use client';

import { useState } from 'react';
import { HomeView } from '@/components/home-view';
import { QuestionView } from '@/components/question-view';
import { CardNumber } from '@/lib/questions-data';

export default function Home() {
  const [currentCard, setCurrentCard] = useState<CardNumber | null>(null);
  const [selectedNumbers, setSelectedNumbers] = useState<Set<CardNumber>>(new Set());
  const [eventName] = useState('🎓 Grand Student Event 2025');

  const handleCardClick = (num: CardNumber) => {
    setCurrentCard(num);
  };

  const handleBack = () => {
    setCurrentCard(null);
  };

  const handleDone = () => {
    // Mark the card as selected
    const newSelected = new Set(selectedNumbers);
    if (currentCard) {
      newSelected.add(currentCard);
    }
    setSelectedNumbers(newSelected);
    setCurrentCard(null);
  };

  return (
    <main className="min-h-screen w-full bg-background">
      {currentCard === null ? (
        <HomeView
          eventName={eventName}
          selectedNumbers={selectedNumbers}
          onCardClick={handleCardClick}
        />
      ) : (
        <QuestionView
          cardNumber={currentCard}
          onBack={handleBack}
          onDone={handleDone}
        />
      )}
    </main>
  );
}
