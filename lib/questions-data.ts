export interface Card {
  bosqich: 1 | 2;
  number: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  bookName: string;
  questions: [string, string, string];
}

export const questionsData: Card[] = [
  // 1-BOSQICH (Blue)
  {
    bosqich: 1,
    number: 1,
    bookName: "The Foundation of Knowledge",
    questions: [
      "What sparked your interest in reading?",
      "Which character resonated with you most?",
      "What is the main theme you discovered?"
    ]
  },
  {
    bosqich: 1,
    number: 2,
    bookName: "Paths of Wisdom",
    questions: [
      "How did the narrative unfold?",
      "What literary device impressed you?",
      "What question did the book answer for you?"
    ]
  },
  {
    bosqich: 1,
    number: 3,
    bookName: "Tales of Enlightenment",
    questions: [
      "What was the turning point in the story?",
      "How did your perspective change?",
      "Which passage will you remember forever?"
    ]
  },
  {
    bosqich: 1,
    number: 4,
    bookName: "Echoes of Truth",
    questions: [
      "What conflict fascinated you most?",
      "How would you describe the author's voice?",
      "What lesson did you carry away?"
    ]
  },
  {
    bosqich: 1,
    number: 5,
    bookName: "Pillars of Understanding",
    questions: [
      "What world did the book create for you?",
      "Which relationship touched your heart?",
      "What would you say to the author?"
    ]
  },
  {
    bosqich: 1,
    number: 6,
    bookName: "Scrolls of Discovery",
    questions: [
      "What surprised you in the narrative?",
      "How does this book connect to your life?",
      "What will you read next?"
    ]
  },
  {
    bosqich: 1,
    number: 7,
    bookName: "Archives of Inspiration",
    questions: [
      "What was the most powerful moment?",
      "How will this book change your thinking?",
      "Who must read this book?"
    ]
  },
  // 2-BOSQICH (Red)
  {
    bosqich: 2,
    number: 1,
    bookName: "Depths of Reflection",
    questions: [
      "What deeper meaning did you uncover?",
      "How does this work compare to others?",
      "What wisdom will you share?"
    ]
  },
  {
    bosqich: 2,
    number: 2,
    bookName: "Crystalline Thoughts",
    questions: [
      "What metaphors stayed with you?",
      "How was the pacing of the story?",
      "What cultural insights did you gain?"
    ]
  },
  {
    bosqich: 2,
    number: 3,
    bookName: "Temples of Ideas",
    questions: [
      "What philosophical question emerged?",
      "How did the ending resonate?",
      "What tradition does this honor?"
    ]
  },
  {
    bosqich: 2,
    number: 4,
    bookName: "Chronicles of Vision",
    questions: [
      "What layers of meaning did you discover?",
      "How was the prose crafted?",
      "What does this teach about humanity?"
    ]
  },
  {
    bosqich: 2,
    number: 5,
    bookName: "Monuments of Thought",
    questions: [
      "What inner transformation occurred?",
      "How did symbols enhance the story?",
      "What legacy does this leave?"
    ]
  },
  {
    bosqich: 2,
    number: 6,
    bookName: "Vaults of Memory",
    questions: [
      "What historical context enriched your reading?",
      "How did the setting matter?",
      "What bonds did you form with characters?"
    ]
  },
  {
    bosqich: 2,
    number: 7,
    bookName: "Sanctums of Truth",
    questions: [
      "What ultimate truth did this reveal?",
      "How will this influence your future?",
      "What is your final reflection?"
    ]
  }
];
