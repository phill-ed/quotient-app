import { IQQuestion } from '@/types'

// IQ Assessment Questions
// Based on Cattell-Horn-Carroll (CHC) theory
// Scoring: Each correct answer = 1 point, total = number correct / total questions * 100

export const iqQuestions: IQQuestion[] = [
  // Verbal Comprehension (5 questions)
  {
    id: 'iq-verb-1',
    type: 'verbal',
    difficulty: 'easy',
    question: 'Choose the word that does NOT belong in the group:',
    options: ['Chair', 'Table', 'Desk', 'Furniture'],
    correctAnswer: 3,
    explanation: 'Furniture is the category, while chair, table, and desk are specific types of furniture.',
    timeLimit: 30
  },
  {
    id: 'iq-verb-2',
    type: 'verbal',
    difficulty: 'medium',
    question: 'If all roses are flowers, and some flowers fade quickly, then:',
    options: [
      'All roses fade quickly',
      'Some roses may fade quickly',
      'No roses fade quickly',
      'Some flowers are not roses'
    ],
    correctAnswer: 1,
    explanation: 'From the premises, we can only conclude that some flowers (which could be roses) fade quickly.',
    timeLimit: 45
  },
  {
    id: 'iq-verb-3',
    type: 'verbal',
    difficulty: 'medium',
    question: 'Find the synonym for "PERSISTENT":',
    options: ['Give up', 'Determined', 'Random', 'Flexible'],
    correctAnswer: 1,
    explanation: 'Persistent means continuing firmly in a course of action despite difficulty.',
    timeLimit: 20
  },
  {
    id: 'iq-verb-4',
    type: 'verbal',
    difficulty: 'hard',
    question: 'Complete the analogy: BOOK is to READING as FOOD is to:',
    options: ['Eating', 'Cooking', 'Restaurant', 'Hungry'],
    correctAnswer: 0,
    explanation: 'Book is used for reading, food is used for eating.',
    timeLimit: 30
  },
  {
    id: 'iq-verb-5',
    type: 'verbal',
    difficulty: 'hard',
    question: 'Which sentence has the same meaning: "Not all that glitters is gold"',
    options: [
      'Everything that glitters is gold',
      'Gold always glitters',
      'Some shiny things are not gold',
      'Only gold glitters'
    ],
    correctAnswer: 2,
    explanation: 'The original statement means that just because something shines does not mean it is valuable gold.',
    timeLimit: 30
  },

  // Logical Reasoning (5 questions)
  {
    id: 'iq-logic-1',
    type: 'logical',
    difficulty: 'easy',
    question: 'If today is Friday, what day will it be 3 days from now?',
    options: ['Monday', 'Saturday', 'Sunday', 'Tuesday'],
    correctAnswer: 0,
    explanation: 'Friday + 1 = Saturday, +2 = Sunday, +3 = Monday.',
    timeLimit: 20
  },
  {
    id: 'iq-logic-2',
    type: 'logical',
    difficulty: 'medium',
    question: 'Find the pattern: 2, 6, 12, 20, 30, ...',
    options: ['42', '36', '40', '44'],
    correctAnswer: 0,
    explanation: 'Pattern: 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, so 6×7=42.',
    timeLimit: 45
  },
  {
    id: 'iq-logic-3',
    type: 'logical',
    difficulty: 'medium',
    question: 'In a race, A finishes before B. B finishes after C. A finishes after C. Who wins?',
    options: ['A', 'B', 'C', 'Cannot be determined'],
    correctAnswer: 2,
    explanation: 'Order: A before B, B after C, A after C means C finishes first.',
    timeLimit: 45
  },
  {
    id: 'iq-logic-4',
    type: 'logical',
    difficulty: 'hard',
    question: 'Which number comes next: 1, 1, 2, 3, 5, 8, ...',
    options: ['11', '13', '21', '16'],
    correctAnswer: 1,
    explanation: 'Fibonacci sequence: each number is sum of two previous. 5+8=13.',
    timeLimit: 30
  },
  {
    id: 'iq-logic-5',
    type: 'logical',
    difficulty: 'hard',
    question: 'All A are B. Some B are C. Some A are C. This is:',
    options: ['Always true', 'Always false', 'Sometimes true', 'Cannot be determined'],
    correctAnswer: 2,
    explanation: 'The statements allow for overlap but do not guarantee the relationship.',
    timeLimit: 45
  },

  // Mathematical Reasoning (5 questions)
  {
    id: 'iq-math-1',
    type: 'mathematical',
    difficulty: 'easy',
    question: 'What is 15% of 200?',
    options: ['15', '20', '30', '45'],
    correctAnswer: 2,
    explanation: '15% × 200 = (15/100) × 200 = 30.',
    timeLimit: 30
  },
  {
    id: 'iq-math-2',
    type: 'mathematical',
    difficulty: 'easy',
    question: 'If x + 5 = 12, then x = ?',
    options: ['5', '6', '7', '8'],
    correctAnswer: 2,
    explanation: 'x = 12 - 5 = 7.',
    timeLimit: 20
  },
  {
    id: 'iq-math-3',
    type: 'mathematical',
    difficulty: 'medium',
    question: 'A shirt costs Rp 150,000 after 25% discount. What was the original price?',
    options: ['Rp 187,500', 'Rp 200,000', 'Rp 225,000', 'Rp 180,000'],
    correctAnswer: 1,
    explanation: 'Let original price be P. 75% of P = 150,000. P = 150,000 ÷ 0.75 = 200,000.',
    timeLimit: 60
  },
  {
    id: 'iq-math-4',
    type: 'mathematical',
    difficulty: 'medium',
    question: 'What is the average of: 10, 20, 30, 40, 50?',
    options: ['25', '30', '35', '40'],
    correctAnswer: 1,
    explanation: 'Sum = 150, Count = 5, Average = 150 ÷ 5 = 30.',
    timeLimit: 30
  },
  {
    id: 'iq-math-5',
    type: 'mathematical',
    difficulty: 'hard',
    question: 'If 3 workers can build 2 houses in 6 days, how many days for 6 workers to build 4 houses?',
    options: ['3 days', '6 days', '9 days', '12 days'],
    correctAnswer: 1,
    explanation: 'More workers (2x) and more houses (2x) = same time. 6 days.',
    timeLimit: 60
  },

  // Spatial Reasoning (5 questions)
  {
    id: 'iq-spatial-1',
    type: 'spatial',
    difficulty: 'easy',
    question: 'Which shape comes next: ⬛ ⬜ ⬛ ⬜ ⬛ ...',
    options: ['⬜', '⬛', '⬛', '⬜'],
    correctAnswer: 0,
    explanation: 'Pattern alternates between black and white squares.',
    timeLimit: 15
  },
  {
    id: 'iq-spatial-2',
    type: 'spatial',
    difficulty: 'medium',
    question: 'Which is the mirror image of: ABC → ?',
    options: ['CBA', 'ᎮᎬᎪ', 'ABC', 'AᎮᎬ'],
    correctAnswer: 0,
    explanation: 'Mirror image reverses the order of letters.',
    timeLimit: 30
  },
  {
    id: 'iq-spatial-3',
    type: 'spatial',
    difficulty: 'medium',
    question: 'A cube has how many faces?',
    options: ['4', '6', '8', '12'],
    correctAnswer: 1,
    explanation: 'A standard cube has 6 faces.',
    timeLimit: 15
  },
  {
    id: 'iq-spatial-4',
    type: 'spatial',
    difficulty: 'hard',
    question: 'Rotate 90° clockwise: □ → ?',
    options: ['▣', '▢', '▤', '▥'],
    correctAnswer: 1,
    explanation: 'A square rotated 90° remains a square but in different orientation.',
    timeLimit: 30
  },
  {
    id: 'iq-spatial-5',
    type: 'spatial',
    difficulty: 'hard',
    question: 'Count the cubes in a 3×3×3 structure:',
    options: ['27', '18', '24', '20'],
    correctAnswer: 0,
    explanation: '3³ = 27 small cubes in a 3×3×3 arrangement.',
    timeLimit: 45
  }
]

// Helper function to calculate IQ score
export function calculateIQScore(answers: { questionId: string; selectedOption: number }[]): {
  totalScore: number
  percentage: number
  verbalScore: number
  logicalScore: number
  mathematicalScore: number
  spatialScore: number
} {
  let totalScore = 0
  let verbalScore = 0
  let logicalScore = 0
  let mathematicalScore = 0
  let spatialScore = 0

  const questionMap = new Map(iqQuestions.map(q => [q.id, q]))

  answers.forEach(answer => {
    const question = questionMap.get(answer.questionId)
    if (question && answer.selectedOption === question.correctAnswer) {
      totalScore++
      switch (question.type) {
        case 'verbal': verbalScore++; break
        case 'logical': logicalScore++; break
        case 'mathematical': mathematicalScore++; break
        case 'spatial': spatialScore++; break
      }
    }
  })

  const percentage = Math.round((totalScore / iqQuestions.length) * 100)

  return {
    totalScore,
    percentage,
    verbalScore,
    logicalScore,
    mathematicalScore,
    spatialScore
  }
}
