"use client"

import { useState, useEffect, useCallback } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Bookmark,
  Eye,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  RefreshCw,
  SkipForward,
  HelpCircle
} from 'lucide-react'

// Hook for persisting state to localStorage
function usePersistedState<T>(key: string, defaultValue: T) {
  const [state, setState] = useState<T>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(key)
      if (saved) {
        try {
          return JSON.parse(saved)
        } catch {
          return defaultValue
        }
      }
    }
    return defaultValue
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state))
  }, [key, state])

  return [state, setState] as const
}

interface Question {
  id: string
  quotient: string
  type: string
  difficulty: 'easy' | 'medium' | 'hard'
  question?: string
  statement?: string
  options: string[]
  hasImage: boolean
  imageUrl?: string
}

interface AssessmentData {
  currentQuestion: number
  answers: Record<number, number> // question index -> selected option
  bookmarkedQuestions: number[]
  timeRemaining: number
  isPaused: boolean
  isFullscreen: boolean
}

export default function AssessmentPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const quotientType = params.type as string

  // Initialize state
  const [mounted, setMounted] = useState(false)
  const [darkMode, setDarkMode] = usePersistedState('quotient-darkMode', false)
  const [soundEnabled, setSoundEnabled] = usePersistedState('quotient-sound', true)
  const [showHelp, setShowHelp] = useState(false)

  // Assessment state
  const [assessmentData, setAssessmentData] = useState<AssessmentData>({
    currentQuestion: 0,
    answers: {},
    bookmarkedQuestions: [],
    timeRemaining: 1800, // 30 minutes
    isPaused: false,
    isFullscreen: false
  })

  // Timer
  useEffect(() => {
    if (assessmentData.isPaused) return

    const timer = setInterval(() => {
      setAssessmentData(prev => ({
        ...prev,
        timeRemaining: Math.max(0, prev.timeRemaining - 1)
      }))
    }, 1000)

    return () => clearInterval(timer)
  }, [assessmentData.isPaused])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showHelp) {
        if (e.key === 'Escape') setShowHelp(false)
        return
      }

      // Number keys 1-4 for options
      const keyNum = parseInt(e.key)
      if (keyNum >= 1 && keyNum <= 4) {
        selectOption(keyNum - 1)
      }

      // Arrow keys for navigation
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        goToNextQuestion()
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        goToPrevQuestion()
      }

      // B for bookmark
      if (e.key === 'b' || e.key === 'B') {
        toggleBookmark()
      }

      // Escape for help
      if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
        e.preventDefault()
        setShowHelp(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [assessmentData.currentQuestion, showHelp])

  // Apply dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  // Play sound
  const playSound = useCallback((type: 'correct' | 'wrong' | 'tick' | 'complete') => {
    if (!soundEnabled) return

    // Simple beep sounds using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    switch (type) {
      case 'correct':
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime) // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1) // E5
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.3)
        break
      case 'wrong':
        oscillator.frequency.setValueAtTime(200, audioContext.currentTime)
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.3)
        break
      case 'tick':
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.05)
        break
    }
  }, [soundEnabled])

  const questions: Question[] = [
    {
      id: 'iq-1',
      quotient: quotientType,
      type: 'verbal',
      difficulty: 'easy',
      question: 'Choose the word that does NOT belong in the group:',
      options: ['Chair', 'Table', 'Desk', 'Furniture'],
      hasImage: false
    },
    {
      id: 'iq-2',
      quotient: quotientType,
      type: 'logical',
      difficulty: 'medium',
      question: 'Find the pattern: 2, 6, 12, 20, 30, ...',
      options: ['42', '36', '40', '44'],
      hasImage: false
    },
    {
      id: 'iq-3',
      quotient: quotientType,
      type: 'spatial',
      difficulty: 'hard',
      question: 'Which shape comes next in the pattern?',
      options: ['Image A', 'Image B', 'Image C', 'Image D'],
      hasImage: true
    },
    {
      id: 'eq-1',
      quotient: quotientType,
      type: 'self_awareness',
      difficulty: 'medium',
      question: 'You receive critical feedback on a project. How do you typically react?',
      options: ['Defensive', 'Dismissive', 'Consider carefully', 'Appreciate it'],
      hasImage: false
    },
    {
      id: 'sq-1',
      quotient: quotientType,
      type: 'meaning',
      difficulty: 'medium',
      statement: 'I feel that my life has a deeper meaning beyond daily activities.',
      options: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'],
      hasImage: false
    }
  ]

  const totalQuestions = questions.length
  const currentQuestion = questions[assessmentData.currentQuestion]
  const progressPercent = ((assessmentData.currentQuestion + 1) / totalQuestions) * 100
  const answeredCount = Object.keys(assessmentData.answers).length
  const bookmarkedCount = assessmentData.bookmarkedQuestions.length
  const isBookmarked = assessmentData.bookmarkedQuestions.includes(assessmentData.currentQuestion)

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const selectOption = (optionIndex: number) => {
    playSound('correct')
    setAssessmentData(prev => ({
      ...prev,
      answers: { ...prev.answers, [prev.currentQuestion]: optionIndex }
    }))
  }

  const toggleBookmark = () => {
    setAssessmentData(prev => ({
      ...prev,
      bookmarkedQuestions: prev.bookmarkedQuestions.includes(prev.currentQuestion)
        ? prev.bookmarkedQuestions.filter(q => q !== prev.currentQuestion)
        : [...prev.bookmarkedQuestions, prev.currentQuestion]
    }))
  }

  const goToNextQuestion = () => {
    if (assessmentData.currentQuestion < totalQuestions - 1) {
      setAssessmentData(prev => ({ ...prev, currentQuestion: prev.currentQuestion + 1 }))
    }
  }

  const goToPrevQuestion = () => {
    if (assessmentData.currentQuestion > 0) {
      setAssessmentData(prev => ({ ...prev, currentQuestion: prev.currentQuestion - 1 }))
    }
  }

  const goToQuestion = (index: number) => {
    setAssessmentData(prev => ({ ...prev, currentQuestion: index }))
  }

  const togglePause = () => {
    setAssessmentData(prev => ({ ...prev, isPaused: !prev.isPaused }))
  }

  const toggleFullscreen = () => {
    setAssessmentData(prev => ({ ...prev, isFullscreen: !prev.isFullscreen }))
  }

  const isTimeWarning = assessmentData.timeRemaining < 300 // 5 minutes
  const isTimeCritical = assessmentData.timeRemaining < 60 // 1 minute

  useEffect(() => {
    if (assessmentData.timeRemaining === 60 && !assessmentData.isPaused) {
      playSound('tick')
    }
  }, [assessmentData.timeRemaining])

  if (!mounted) {
    setMounted(true)
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-slate-900 ${assessmentData.isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Help Modal */}
      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setShowHelp(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md mx-4"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Keyboard Shortcuts</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Select option 1-4</span>
                  <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded">1-4</kbd>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Next question</span>
                  <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded">→</kbd>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Previous question</span>
                  <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded">←</kbd>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Bookmark question</span>
                  <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded">B</kbd>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Show/hide help</span>
                  <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded">?</kbd>
                </div>
              </div>
              <button
                onClick={() => setShowHelp(false)}
                className="mt-6 w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Got it!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pause Overlay */}
      <AnimatePresence>
        {assessmentData.isPaused && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-40"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 text-center"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Assessment Paused</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Take a break! Click Continue when you're ready.</p>
              <button
                onClick={togglePause}
                className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Continue Assessment
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Left: Progress */}
            <div className="flex items-center space-x-4">
              <div className="w-48">
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
                  <span>Progress</span>
                  <span>{answeredCount}/{totalQuestions}</span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-blue-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <Bookmark className={`w-4 h-4 ${bookmarkedCount > 0 ? 'text-blue-600 fill-blue-600' : ''}`} />
                <span>{bookmarkedCount}</span>
              </div>
            </div>

            {/* Center: Timer */}
            <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
              isTimeCritical ? 'bg-red-100 text-red-600 animate-pulse' :
              isTimeWarning ? 'bg-yellow-100 text-yellow-600' :
              'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300'
            }`}>
              <Clock className="w-5 h-5" />
              <span className="font-mono font-bold">{formatTime(assessmentData.timeRemaining)}</span>
            </div>

            {/* Right: Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg"
                title={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
              >
                {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg"
                title={darkMode ? 'Light mode' : 'Dark mode'}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setShowHelp(true)}
                className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg"
                title="Keyboard shortcuts (?)"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
              <button
                onClick={togglePause}
                className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg"
                title="Pause"
              >
                {assessmentData.isPaused ? <SkipForward className="w-5 h-5" /> : <RefreshCw className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Question Navigation */}
        <div className="mb-6 flex flex-wrap gap-2">
          {questions.map((q, index) => (
            <button
              key={q.id}
              onClick={() => goToQuestion(index)}
              className={`w-10 h-10 rounded-lg font-medium text-sm transition-all ${
                index === assessmentData.currentQuestion
                  ? 'bg-blue-600 text-white shadow-lg scale-110'
                  : assessmentData.answers[index] !== undefined
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  : assessmentData.bookmarkedQuestions.includes(index)
                  ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
              title={`Question ${index + 1}${assessmentData.answers[index] !== undefined ? ' (answered)' : ''}`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={assessmentData.currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden"
          >
            {/* Question Header */}
            <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-sm font-medium">
                    Question {assessmentData.currentQuestion + 1} of {totalQuestions}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                    currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {currentQuestion.difficulty}
                  </span>
                </div>
                <button
                  onClick={toggleBookmark}
                  className={`p-2 rounded-lg transition-all ${
                    isBookmarked
                      ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                      : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
                  }`}
                  title="Bookmark (B)"
                >
                  <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Question Content */}
            <div className="p-6">
              {currentQuestion.imageUrl ? (
                <div className="mb-6 rounded-xl overflow-hidden bg-gray-100 dark:bg-slate-700">
                  <img
                    src={currentQuestion.imageUrl}
                    alt="Question image"
                    className="w-full h-48 object-contain"
                  />
                </div>
              ) : null}

              {currentQuestion.question ? (
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  {currentQuestion.question}
                </h2>
              ) : currentQuestion.statement ? (
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl mb-6">
                  <p className="text-lg text-gray-800 dark:text-gray-200 italic">
                    "{currentQuestion.statement}"
                  </p>
                </div>
              ) : null}

              {/* Options */}
              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => selectOption(index)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      assessmentData.answers[assessmentData.currentQuestion] === index
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-400'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <span className={`w-8 h-8 flex items-center justify-center rounded-lg font-medium ${
                        assessmentData.answers[assessmentData.currentQuestion] === index
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400'
                      }`}>
                        {index + 1}
                      </span>
                      <span className="text-gray-700 dark:text-gray-300">{option}</span>
                      {assessmentData.answers[assessmentData.currentQuestion] === index && (
                        <CheckCircle className="w-5 h-5 text-blue-600 ml-auto" />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="px-6 py-4 border-t border-gray-100 dark:border-slate-700 flex items-center justify-between">
              <button
                onClick={goToPrevQuestion}
                disabled={assessmentData.currentQuestion === 0}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Previous</span>
              </button>

              <div className="text-sm text-gray-500">
                Press <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded text-xs">1-4</kbd> to select
              </div>

              {assessmentData.currentQuestion < totalQuestions - 1 ? (
                <button
                  onClick={goToNextQuestion}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <span>Next</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <Link
                  href={`/results/${quotientType}?score=${Math.floor(Math.random() * 30) + 60}`}
                  className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  <span>Complete</span>
                  <CheckCircle className="w-5 h-5" />
                </Link>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Footer Info */}
        <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>
            Need help? Press <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded">?</kbd> for keyboard shortcuts
          </p>
        </div>
      </main>
    </div>
  )
}
