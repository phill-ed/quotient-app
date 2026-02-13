'use client'

import { useState, useEffect, useCallback } from 'react'
import { TimerConfig, AssessmentTimerState, formatTime } from '@/types/timer'

interface UseTimerProps {
  config: TimerConfig
  onTimeUp: () => void
  onWarning?: () => void
}

export function useTimer({ config, onTimeUp, onWarning }: UseTimerProps) {
  const [state, setState] = useState<AssessmentTimerState>({
    quotientType: config.quotientType,
    timeRemaining: config.timeLimit * 60,
    isActive: false,
    isPaused: false,
    showWarning: false
  })

  // Start timer
  const start = useCallback(() => {
    setState(prev => ({ ...prev, isActive: true, isPaused: false }))
  }, [])

  // Pause timer
  const pause = useCallback(() => {
    setState(prev => ({ ...prev, isPaused: true }))
  }, [])

  // Resume timer
  const resume = useCallback(() => {
    setState(prev => ({ ...prev, isPaused: false }))
  }, [])

  // Reset timer
  const reset = useCallback(() => {
    setState({
      quotientType: config.quotientType,
      timeRemaining: config.timeLimit * 60,
      isActive: false,
      isPaused: false,
      showWarning: false
    })
  }, [config.timeLimit, config.quotientType])

  // Add time
  const addTime = useCallback((seconds: number) => {
    setState(prev => ({
      ...prev,
      timeRemaining: prev.timeRemaining + seconds
    }))
  }, [])

  // Timer tick effect
  useEffect(() => {
    if (!state.isActive || state.isPaused || !config.enabled) return

    const interval = setInterval(() => {
      setState(prev => {
        if (prev.timeRemaining <= 0) {
          clearInterval(interval)
          onTimeUp()
          return { ...prev, timeRemaining: 0, isActive: false }
        }

        // Warning at configured time
        const warningSeconds = config.warningAt * 60
        if (prev.timeRemaining === warningSeconds) {
          onWarning?.()
          return { ...prev, showWarning: true, timeRemaining: prev.timeRemaining - 1 }
        }

        // Hide warning when time is up
        if (prev.timeRemaining < warningSeconds && !prev.showWarning) {
          return { ...prev, timeRemaining: prev.timeRemaining - 1 }
        }

        return { ...prev, timeRemaining: prev.timeRemaining - 1 }
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [state.isActive, state.isPaused, config.enabled, config.warningAt, onTimeUp, onWarning])

  const formattedTime = formatTime(state.timeRemaining)
  const progress = (state.timeRemaining / (config.timeLimit * 60)) * 100

  return {
    ...state,
    formattedTime,
    progress,
    start,
    pause,
    resume,
    reset,
    addTime
  }
}
