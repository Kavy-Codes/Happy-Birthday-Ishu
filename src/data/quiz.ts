export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
}

// ============================================================
// QUIZ, questions about Kavy, answered by Ishika.
// correctIndex is 0-based into options.
// ============================================================

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'quiz-01',
    question: 'What is the most likely thing Kavy says?',
    options: [
      'I love you, Ishika',
      'What\u2019s for dinner?',
      'Okay, but hear me out',
      'I told you so',
    ],
    correctIndex: 0,
  },
  {
    id: 'quiz-02',
    question: 'What does Kavy do when he misses his wife?',
    options: [
      'Views her photos, rereads her old messages, and sends hugs virtually',
      'Acts busy until the feeling passes',
      'Orders food and forgets about it',
      'Waits for her to text first',
    ],
    correctIndex: 0,
  },
  {
    id: 'quiz-03',
    question: 'What makes Kavy happiest?',
    options: [
      'His wife',
      'Sleeping in',
      'His phone notifications',
      'A quiet day',
    ],
    correctIndex: 0,
  },
  {
    id: 'quiz-04',
    question: 'What would Kavy bring on a rainy day?',
    options: [
      'An umbrella and a mood',
      'Just his phone',
      'Nothing, he loves rain',
      'The warmest hugs, some dark chocolates, and a blanket to cuddle in',
    ],
    correctIndex: 3,
  },
  {
    id: 'quiz-05',
    question: 'What is Kavy\u2019s favorite thing about Ishika?',
    options: [
      'Her laugh',
      'Her whole existence',
      'Her cooking',
      'Her patience',
    ],
    correctIndex: 1,
  },
  {
    id: 'quiz-06',
    question: 'How does Kavy\u2019s world change when Ishika smiles?',
    options: [
      'Everything blooms. The whole world gets brighter, softer, and so much more magical.',
      'It stays the same, he\u2019s too cool to notice',
      'He gets a little nervous',
      'He checks if he has food in the house',
    ],
    correctIndex: 0,
  },
]
