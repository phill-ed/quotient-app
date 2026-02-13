import { iqQuestions } from './iq-questions'
import { eqQuestions } from './eq-questions'
import { sqQuestions } from './sq-questions'
import { aqQuestions } from './aq-questions'
import { socialQuestions } from './social-questions'

export { iqQuestions, eqQuestions, sqQuestions, aqQuestions, socialQuestions }

export const quotientConfig = [
  {
    type: 'IQ',
    name: 'Intelligence Quotient',
    description: 'Measures cognitive abilities including logical reasoning, verbal comprehension, and problem-solving skills.',
    questions: iqQuestions,
    totalQuestions: iqQuestions.length,
    estimatedTime: Math.ceil(iqQuestions.reduce((acc, q) => acc + q.timeLimit, 0) / 60)
  },
  {
    type: 'EQ',
    name: 'Emotional Quotient',
    description: 'Assesses emotional intelligence including self-awareness, empathy, and social skills.',
    questions: eqQuestions,
    totalQuestions: eqQuestions.length,
    estimatedTime: Math.ceil(eqQuestions.reduce((acc, q) => acc + q.timeLimit, 0) / 60)
  },
  {
    type: 'SQ_Spiritual',
    name: 'Spiritual Quotient',
    description: 'Evaluates spiritual intelligence including meaning, purpose, values, and existential reasoning.',
    questions: sqQuestions,
    totalQuestions: sqQuestions.length,
    estimatedTime: Math.ceil(sqQuestions.reduce((acc, q) => acc + q.timeLimit, 0) / 60)
  },
  {
    type: 'AQ',
    name: 'Adversity Quotient',
    description: 'Measures resilience and ability to handle challenges, setbacks, and adversity.',
    questions: aqQuestions,
    totalQuestions: aqQuestions.length,
    estimatedTime: Math.ceil(aqQuestions.reduce((acc, q) => acc + q.timeLimit, 0) / 60)
  },
  {
    type: 'SQ_Social',
    name: 'Social Quotient',
    description: 'Assesses social intelligence including communication, empathy, and relationship management.',
    questions: socialQuestions,
    totalQuestions: socialQuestions.length,
    estimatedTime: Math.ceil(socialQuestions.reduce((acc, q) => acc + q.timeLimit, 0) / 60)
  }
]

export const scoreLevels = [
  { range: [0, 20], label: 'Very Low', color: 'red' },
  { range: [21, 40], label: 'Low', color: 'orange' },
  { range: [41, 60], label: 'Average', color: 'yellow' },
  { range: [61, 80], label: 'High', color: 'blue' },
  { range: [81, 100], label: 'Very High', color: 'green' }
]

export function getScoreLevel(percentage: number) {
  return scoreLevels.find(level => percentage >= level.range[0] && percentage <= level.range[1]) || scoreLevels[0]
}
