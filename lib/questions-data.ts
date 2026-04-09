export const questionsData = {
  1: [
    "What is your favorite thing about this event?",
    "Who did you meet that surprised you?",
    "What was the most memorable moment so far?"
  ],
  2: [
    "Which activity was the most fun?",
    "What would you do differently next time?",
    "Rate your experience on a scale of 1-10"
  ],
  3: [
    "What skill did you learn today?",
    "Who did you collaborate with?",
    "What inspired you the most?"
  ],
  4: [
    "Describe the energy of the event",
    "What surprised you the most?",
    "Would you attend again?"
  ],
  5: [
    "What was your favorite snack?",
    "Who made you laugh?",
    "What's one thing you'll remember forever?"
  ],
  6: [
    "What challenge did you overcome?",
    "How did the event impact you?",
    "What's your biggest takeaway?"
  ],
  7: [
    "What connection did you make?",
    "What was worth the wait?",
    "How will you use what you learned?"
  ],
  8: [
    "What was the best workshop?",
    "Who did you have the best conversation with?",
    "What should we do next year?"
  ],
  9: [
    "What moment made you smile?",
    "What was unexpectedly awesome?",
    "Who inspired you most?"
  ],
  10: [
    "What skill would you like to develop more?",
    "What was the highlight?",
    "Would you recommend this to friends?"
  ],
  11: [
    "What challenge excited you?",
    "What team moment was special?",
    "What's one thing you want to remember?"
  ],
  12: [
    "What made you feel included?",
    "What activity should we repeat?",
    "How will you stay connected?"
  ],
  13: [
    "What was the most interesting idea you heard?",
    "What collaboration surprised you?",
    "What's your favorite memory?"
  ],
  14: [
    "What resource will you use after today?",
    "What was the energy level?",
    "Who should you follow up with?"
  ],
  15: [
    "What's one action you'll take from this?",
    "What made this event special?",
    "What's your parting thought?"
  ]
} as const;

export type CardNumber = keyof typeof questionsData;
