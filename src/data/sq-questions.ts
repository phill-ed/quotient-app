import { SQQuestion } from '@/types'

// Spiritual Quotient (SQ) Assessment Questions
// Based on Zohar and Uprichard's Spiritual Intelligence model
// Areas: Meaning, Purpose, Values, Mindfulness, Existential Reasoning
// Scoring: 1-5 Likert scale, averaged and converted to 0-100

export const sqQuestions: SQQuestion[] = [
  // Meaning & Purpose (6 questions)
  {
    id: 'sq-mean-1',
    dimension: 'meaning',
    statement: 'I feel that my life has a deeper meaning beyond daily activities.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-mean-2',
    dimension: 'meaning',
    statement: 'I often contemplate why I exist and what my purpose is in life.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-mean-3',
    dimension: 'meaning',
    statement: 'I believe that every experience in life teaches me something valuable.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-mean-4',
    dimension: 'purpose',
    statement: 'I have a clear sense of my life\'s mission or calling.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-mean-5',
    dimension: 'purpose',
    statement: 'My daily actions are aligned with my core life purpose.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-mean-6',
    dimension: 'purpose',
    statement: 'I feel that my work/contributions make a positive difference in the world.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },

  // Values (5 questions)
  {
    id: 'sq-val-1',
    dimension: 'values',
    statement: 'I have clear personal values that guide my decisions.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-val-2',
    dimension: 'values',
    statement: 'I would never compromise my values for personal gain.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-val-3',
    dimension: 'values',
    statement: 'I treat others according to principles like honesty and fairness.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-val-4',
    dimension: 'values',
    statement: 'I reflect regularly on whether my actions match my beliefs.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-val-5',
    dimension: 'values',
    statement: 'I can easily identify when I\'m being untrue to myself.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },

  // Mindfulness (5 questions)
  {
    id: 'sq-mind-1',
    dimension: 'mindfulness',
    statement: 'I am fully present in the moment rather than dwelling on past or future.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-mind-2',
    dimension: 'mindfulness',
    statement: 'I practice being aware of my thoughts and feelings without judgment.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-mind-3',
    dimension: 'mindfulness',
    statement: 'I can observe my emotions without being overwhelmed by them.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-mind-4',
    dimension: 'mindfulness',
    statement: 'I take time to appreciate the simple things in life.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-mind-5',
    dimension: 'mindfulness',
    statement: 'I am aware of how my actions affect others and the world around me.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },

  // Existential Reasoning (5 questions)
  {
    id: 'sq-exist-1',
    dimension: 'existential',
    statement: 'I have thought deeply about questions like "What happens after death?"',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-exist-2',
    dimension: 'existential',
    statement: 'I can contemplate complex questions about life\'s meaning without anxiety.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-exist-3',
    dimension: 'existential',
    statement: 'I believe that life has inherent meaning even during difficult times.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-exist-4',
    dimension: 'existential',
    statement: 'I am comfortable with uncertainty and the unknown.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-exist-5',
    dimension: 'existential',
    statement: 'I reflect on my place in the universe and my connection to something larger.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },

  // Transcendence (4 questions)
  {
    id: 'sq-trans-1',
    dimension: 'transcendence',
    statement: 'I feel a sense of connection to something greater than myself.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-trans-2',
    dimension: 'transcendence',
    statement: 'I have experienced moments of profound peace or joy.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-trans-3',
    dimension: 'transcendence',
    statement: 'I practice gratitude regularly for what I have.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  },
  {
    id: 'sq-trans-4',
    dimension: 'transcendence',
    statement: 'I find meaning in contributing to future generations or causes larger than myself.',
    responses: [
      { option: 1, text: 'Strongly Disagree', score: 1 },
      { option: 2, text: 'Disagree', score: 2 },
      { option: 3, text: 'Neutral', score: 3 },
      { option: 4, text: 'Agree', score: 4 },
      { option: 5, text: 'Strongly Agree', score: 5 }
    ],
    timeLimit: 30
  }
]

// Helper function to calculate SQ score
export function calculateSQScore(answers: { questionId: string; selectedOption: number }[]): {
  totalScore: number
  percentage: number
  meaning: number
  values: number
  mindfulness: number
  existential: number
  transcendence: number
} {
  const questionMap = new Map(sqQuestions.map(q => [q.id, q]))
  
  const dimensionScores: Record<string, { total: number; count: number }> = {
    meaning: { total: 0, count: 0 },
    values: { total: 0, count: 0 },
    mindfulness: { total: 0, count: 0 },
    existential: { total: 0, count: 0 },
    transcendence: { total: 0, count: 0 }
  }

  let totalScore = 0

  answers.forEach(answer => {
    const question = questionMap.get(answer.questionId)
    if (question) {
      const response = question.responses.find(r => r.option === answer.selectedOption)
      if (response) {
        totalScore += response.score
        dimensionScores[question.dimension].total += response.score
        dimensionScores[question.dimension].count++
      }
    }
  })

  const maxPossible = sqQuestions.length * 5
  const percentage = Math.round((totalScore / maxPossible) * 100)

  return {
    totalScore,
    percentage,
    meaning: Math.round((dimensionScores.meaning.total / (dimensionScores.meaning.count * 5)) * 100) || 0,
    values: Math.round((dimensionScores.values.total / (dimensionScores.values.count * 5)) * 100) || 0,
    mindfulness: Math.round((dimensionScores.mindfulness.total / (dimensionScores.mindfulness.count * 5)) * 100) || 0,
    existential: Math.round((dimensionScores.existential.total / (dimensionScores.existential.count * 5)) * 100) || 0,
    transcendence: Math.round((dimensionScores.transcendence.total / (dimensionScores.transcendence.count * 5)) * 100) || 0
  }
}
