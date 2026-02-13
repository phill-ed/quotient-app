// Quotient Assessment App - TypeScript Types

export interface User {
  id: string
  name: string
  email: string
  birthdate: string
  completedQuotients: string[]
  createdAt: Date
}

export interface AssessmentResult {
  id: string
  userId: string
  quotientType: QuotientType
  score: number
  percentile: number
  level: string
  answers: Answer[]
  completedAt: Date
}

export type QuotientType = 'IQ' | 'EQ' | 'SQ_Spiritual' | 'AQ' | 'SQ_Social'

export interface Answer {
  questionId: string
  selectedOption: number
  timeSpent: number
}

// IQ Types
export interface IQQuestion {
  id: string
  type: 'verbal' | 'logical' | 'mathematical' | 'spatial'
  difficulty: 'easy' | 'medium' | 'hard'
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  timeLimit: number
}

// EQ Types
export interface EQQuestion {
  id: string
  dimension: 'self_awareness' | 'self_regulation' | 'motivation' | 'empathy' | 'social_skills'
  scenario: string
  responses: {
    option: number
    text: string
    score: number
  }[]
  timeLimit: number
}

// Spiritual Quotient Types
export interface SQQuestion {
  id: string
  dimension: 'meaning' | 'purpose' | 'values' | 'mindfulness' | 'existential'
  statement: string
  responses: {
    option: number
    text: string
    score: number
  }[]
  timeLimit: number
}

// Adversity Quotient Types
export interface AQQuestion {
  id: string
  dimension: 'persistence' | 'optimism' | 'resilience' | 'adaptability' | 'problem_solving'
  scenario: string
  responses: {
    option: number
    text: string
    score: number
  }[]
  timeLimit: number
}

// Social Quotient Types
export interface SocialQuestion {
  id: string
  dimension: 'social_awareness' | 'relationship' | 'communication' | 'empathy' | 'conflict'
  scenario: string
  responses: {
    option: number
    text: string
    score: number
  }[]
  timeLimit: number
}

// Scoring Types
export interface QuotientScore {
  type: QuotientType
  name: string
  fullName: string
  score: number
  percentile: number
  level: 'Very Low' | 'Low' | 'Average' | 'High' | 'Very High'
  description: string
  dimensions?: DimensionScore[]
}

export interface DimensionScore {
  name: string
  score: number
  feedback: string
}

export interface FullAnalysis {
  userId: string
  overallProfile: string
  strengths: string[]
  areasForImprovement: string[]
  recommendations: string[]
  careerSuggestions: string[]
  personalGrowthPlan: string
}
export * from './timer'
