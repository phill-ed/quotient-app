// Timer Configuration Types for Admin Dashboard

export interface TimerConfig {
  id: string
  quotientType: 'IQ' | 'EQ' | 'SQ_Spiritual' | 'AQ' | 'SQ_Social'
  enabled: boolean
  timeLimit: number // in minutes
  showTimer: boolean
  autoSubmit: boolean
  warningAt: number // minutes remaining for warning
  createdAt: Date
  updatedAt: Date
}

export interface AssessmentTimerState {
  quotientType: string
  timeRemaining: number // seconds
  isActive: boolean
  isPaused: boolean
  showWarning: boolean
}

export const defaultTimerConfig: TimerConfig[] = [
  {
    id: 'timer-iq',
    quotientType: 'IQ',
    enabled: true,
    timeLimit: 30, // 30 minutes for 20 questions
    showTimer: true,
    autoSubmit: true,
    warningAt: 5, // warn at 5 minutes left
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'timer-eq',
    quotientType: 'EQ',
    enabled: true,
    timeLimit: 25, // 25 minutes for 25 questions
    showTimer: true,
    autoSubmit: true,
    warningAt: 5,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'timer-sq',
    quotientType: 'SQ_Spiritual',
    enabled: true,
    timeLimit: 25, // 25 minutes for 25 questions
    showTimer: true,
    autoSubmit: true,
    warningAt: 5,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'timer-aq',
    quotientType: 'AQ',
    enabled: true,
    timeLimit: 20, // 20 minutes for 20 questions
    showTimer: true,
    autoSubmit: true,
    warningAt: 3,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'timer-sq-social',
    quotientType: 'SQ_Social',
    enabled: true,
    timeLimit: 25, // 25 minutes for 25 questions
    showTimer: true,
    autoSubmit: true,
    warningAt: 5,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]

export function getTimerConfig(quotientType: string, configs: TimerConfig[]): TimerConfig {
  return configs.find(c => c.quotientType === quotientType) || 
    defaultTimerConfig.find(c => c.quotientType === quotientType) ||
    defaultTimerConfig[0]
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}
