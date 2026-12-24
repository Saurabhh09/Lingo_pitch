export type OptionKey = 'A' | 'B' | 'C'

export interface PracticeOption {
  key: OptionKey
  text: string
}

export interface PracticeScenario {
  id: string
  chipLabel: string
  topicLabel: string
  level: string
  keywords: readonly string[]
  situation: string
  question: string
  options: readonly PracticeOption[]
  correctOption: OptionKey
  hint: string
  feedback: string
  usesSampleNames?: boolean
}

export const PRACTICE_SCENARIOS: readonly PracticeScenario[] = [
  {
    id: 'old-friends',
    chipLabel: 'Meeting an old friend',
    topicLabel: 'Old friends',
    level: 'A2',
    keywords: ['friend', 'friends', 'greet', 'greeting', 'reunion', 'five years', 'old friend', 'meet'],
    situation: '{learner} spots {partner} after five years.',
    question: 'Which greeting sounds natural?',
    options: [
      { key: 'A', text: 'Where you have been?' },
      { key: 'B', text: "It's been ages! How have you been?" },
      { key: 'C', text: 'How you are doing yesterday?' },
    ],
    correctOption: 'B',
    hint: 'Think about the natural tense for asking about time since you last met.',
    feedback: 'B. “How have you been?” asks about the time since you last met.',
    usesSampleNames: true,
  },
  {
    id: 'job-interview',
    chipLabel: 'Job interview',
    topicLabel: 'Job interview',
    level: 'B1',
    keywords: ['interview', 'job', 'hiring', 'resume', 'cv', 'career', 'work'],
    situation: 'The interviewer asks “Tell me about yourself.”',
    question: 'Which opener gives relevant experience?',
    options: [
      { key: 'A', text: "It's all in my CV." },
      { key: 'B', text: 'What time does this end?' },
      { key: 'C', text: 'I spent two years helping customers resolve billing issues.' },
    ],
    correctOption: 'C',
    hint: 'Pick the sentence that shares a concrete piece of work experience.',
    feedback: 'C. A specific example gives the interviewer something to ask about.',
  },
  {
    id: 'restaurant',
    chipLabel: 'Restaurant',
    topicLabel: 'Restaurant',
    level: 'A2',
    keywords: ['meal', 'food', 'restaurant', 'order', 'dish', 'menu', 'vegetarian', 'dinner', 'cafe'],
    situation: 'You want a vegetarian option at a restaurant.',
    question: 'How would you ask politely?',
    options: [
      { key: 'A', text: 'Could you recommend a vegetarian dish?' },
      { key: 'B', text: 'Recommend me now.' },
      { key: 'C', text: 'You vegetarian dish?' },
    ],
    correctOption: 'A',
    hint: 'Look for the question form that begins with a polite request.',
    feedback: 'A. “Could you” makes a polite request.',
  },
  {
    id: 'travel',
    chipLabel: 'Travel',
    topicLabel: 'Travel',
    level: 'A2',
    keywords: ['airport', 'abroad', 'travel', 'flight', 'gate', 'board', 'trip', 'visa'],
    situation: 'Ask an airport employee where to board.',
    question: 'Which question is clear and polite?',
    options: [
      { key: 'A', text: 'Where I should go yesterday?' },
      { key: 'B', text: 'Could you tell me which gate I need?' },
      { key: 'C', text: 'I have gate?' },
    ],
    correctOption: 'B',
    hint: 'After an indirect opener, notice the natural word order.',
    feedback: 'B. After “Could you tell me”, use statement word order.',
  },
  {
    id: 'international-client',
    chipLabel: 'International client',
    topicLabel: 'International client',
    level: 'B2',
    keywords: ['client', 'business', 'deadline', 'meeting', 'time zone', 'delivery', 'project', 'email'],
    situation: 'Confirm a deadline across time zones.',
    question: 'Which message avoids confusion?',
    options: [
      { key: 'A', text: "It'll be ready sometime." },
      { key: 'B', text: "Let's speak later." },
      { key: 'C', text: 'Can we confirm Friday at 3 pm IST for delivery?' },
    ],
    correctOption: 'C',
    hint: 'Choose the reply that removes guesswork across countries.',
    feedback: 'C. A date, time and time zone remove ambiguity.',
  },
  {
    id: 'introduction',
    chipLabel: 'Introduction',
    topicLabel: 'Introduction',
    level: 'A2',
    keywords: ['introduce', 'introduction', 'professional', 'networking', 'myself', 'event'],
    situation: "You're at a networking event.",
    question: 'Which introduction is clear and welcoming?',
    options: [
      { key: 'A', text: "Hi, I'm {learner}. I train new sales teams. What do you do?" },
      { key: 'B', text: 'Myself {learner}. Work sales.' },
      { key: 'C', text: 'You tell first.' },
    ],
    correctOption: 'A',
    hint: 'Pick the opener that shares your name, role and invites a conversation.',
    feedback: 'A. Give your name, explain your role and invite a reply.',
    usesSampleNames: true,
  },
] as const

export interface VocabLesson {
  id: string
  unitTitle: string
  level: string
  word: string
  pronunciation: string
  partOfSpeech: string
  meaning: string
  exampleSentence: string
  question: string
  options: readonly PracticeOption[]
  correctOption: OptionKey
  hint: string
  feedback: string
}

export const VOCAB_LESSON: VocabLesson = {
  id: 'vocab-reschedule',
  unitTitle: 'Everyday workplace English',
  level: 'B1',
  word: 'reschedule',
  pronunciation: 'riːˈʃedjuːl',
  partOfSpeech: 'verb',
  meaning: 'arrange a new time',
  exampleSentence: 'Could we reschedule Friday’s call to Monday morning?',
  question: 'Which expression politely requests a different meeting time?',
  options: [
    { key: 'A', text: 'Change the time now.' },
    { key: 'B', text: 'Could we reschedule our meeting to Thursday at 4 pm?' },
    { key: 'C', text: 'Meeting moved yesterday.' },
  ],
  correctOption: 'B',
  hint: 'Use “Could we” followed by the new word and a clear proposed time.',
  feedback: 'B. Using “reschedule” with a polite opener and a proposed time keeps the request clear.',
}

export interface ClassGameQuestion {
  id: string
  prompt: string
  situation: string
  options: readonly PracticeOption[]
  correctOption: OptionKey
  hint: string
  feedback: string
  spectatorPrompt: string
}

export const CLASS_GAME_QUESTION: ClassGameQuestion = {
  id: 'game-clarification',
  situation: 'A classmate explains a new rule quickly during a discussion.',
  prompt: 'Which sentence politely asks for clarification?',
  options: [
    { key: 'A', text: 'Say again now.' },
    { key: 'B', text: 'Could you explain what you mean?' },
    { key: 'C', text: 'What you say?' },
  ],
  correctOption: 'B',
  hint: 'Look for the polite, grammatically complete question.',
  feedback: 'B. “Could you explain what you mean?” asks politely without sounding abrupt.',
  spectatorPrompt: 'Which wording sounded more polite?',
}

export const HACKER_REWARD_CREDITS = [20, 40, 60] as const

export const INITIAL_LEARNER = {
  name: 'Mira',
  streakDays: 7,
  xp: 1240,
  wordsLearned: 45,
  completedLessons: 8,
  totalLessons: 24,
  gamesWon: 3,
  dailyGoalMinutes: 10,
} as const

export const SAMPLE_CLASSMATES = {
  primary: 'Mira',
  second: 'Kabir',
  third: 'Riya',
} as const
