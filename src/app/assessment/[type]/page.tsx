"use client"

import { useState, useEffect, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Clock, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle,
  AlertCircle,
  Image as ImageIcon,
  Send
} from 'lucide-react'
import { iqQuestions } from '@/data/iq-questions'
import { eqQuestions } from '@/data/eq-questions'
import { sqQuestions } from '@/data/sq-questions'
import { aqQuestions } from '@/data/aq-questions'
import { socialQuestions } from '@/data/social-questions'
import { useTimer } from '@/hooks/useTimer'

interface Answer {
  questionId: string
  selectedOption: number
  timeSpent: number
}

const quotientInfo: Record<string, { name: string; description: string; icon: string; color: string }> = {
  IQ: { name: 'Intelligence', description: 'Cognitive Abilities', icon: '🧠', color: 'bg-blue-100 text-blue-600' },
  EQ: { name: 'Emotional', description: 'Emotional Intelligence', icon: '💜', color: 'bg-pink-100 text-pink-600' },
  SQ_Spiritual: { name: 'Spiritual', description: 'Spiritual Intelligence', icon: '✨', color: 'bg-purple-100 text-purple-600' },
  AQ: { name: 'Adversity', description: 'Resilience Quotient', icon: '🛡️', color: 'bg-orange-100 text-orange-600' },
  SQ_Social: { name: 'Social', description: 'Social Intelligence', icon: '👥', color: 'bg-teal-100 text-teal-600' }
}

export default function AssessmentPage() {
  const params = useParams()
  const router = useRouter()
  const quotientType = params.type as string

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [isPaused, setIsPaused] = useState(false)
  const [showIntro, setShowIntro] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  // Get questions based on type
  const getQuestions = () => {
    switch (quotientType) {
      case 'IQ': return iqQuestions
      case 'EQ': return eqQuestions
      case 'SQ_Spiritual': return sqQuestions
      case 'AQ': return aqQuestions
      case 'SQ_Social': return socialQuestions
      default: return iqQuestions
    }
  }

  const questions = getQuestions()
  const info = quotientInfo[quotientType] || quotientInfo['IQ']

  // Timer config (default, can be from admin settings)
  const timerConfig = {
    quotientType,
    enabled: true,
    timeLimit: quotientType === 'AQ' ? 20 : 25,
    showTimer: true,
    autoSubmit: true,
    warningAt: 5
  }

  const handleTimeUp = useCallback(() => {
    handleSubmit()
  }, [answers])

  const timer = useTimer({
    config: timerConfig,
    onTimeUp: handleTimeUp,
    onWarning: () => {
      // Could trigger sound or visual warning
    }
  })

  // Start timer after intro
  useEffect(() => {
    if (!showIntro && !timer.isActive && !submitted) {
      timer.start()
    }
  }, [showIntro, timer.isActive, submitted])

  const handleAnswer = (questionId: string, option: number) => {
    setAnswers(prev => {
      const existing = prev.findIndex(a => a.questionId === questionId)
      if (existing >= 0) {
        const updated = [...prev]
        updated[existing] = { ...updated[existing], selectedOption: option }
        return updated
      }
      return [...prev, { questionId, selectedOption: option, timeSpent: 0 }]
    })
  }

  const handleSubmit = () => {
    timer.pause()
    setSubmitted(true)
    
    // Calculate score
    const score = calculateScore()
    
    // Navigate to results
    router.push(`/results/${quotientType}?score=${score}`)
  }

  const calculateScore = () => {
    let correct = 0
    questions.forEach(q => {
      const answer = answers.find(a => a.questionId === q.id)
      if (answer && 'correctAnswer' in q) {
        if (answer.selectedOption === q.correctAnswer) correct++
      } else if (answer && 'responses' in q) {
        const response = (q as any).responses.find((r: any) => r.option === answer.selectedOption)
        if (response) correct += response.score
      }
    })
    
    const maxScore = questions.reduce((acc, q) => {
      if ('correctAnswer' in q) return acc + 1
      return acc + 5
    }, 0)
    
    return Math.round((correct / maxScore) * 100)
  }

  const getAnsweredCount = () => answers.length
  const progress = (getAnsweredCount() / questions.length) * 100

  // Intro Screen
  if (showIntro) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg w-full card text-center"
        >
          <div className={`w-20 h-20 ${info.color} rounded-2xl flex items-center justify-center mx-auto mb-6 text-4xl`}>
            {info.icon}
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {info.name} Assessment
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {info.description}
          </p>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">{questions.length}</div>
                <div className="text-sm text-gray-500">Questions</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">{timerConfig.timeLimit}</div>
                <div className="text-sm text-gray-500">Minutes</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">100</div>
                <div className="text-sm text-gray-500">Points</div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowIntro(false)}
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            <span>Start Assessment</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* Header */}
      <header className="sticky top-0 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-gray-700 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{info.icon}</span>
              <div>
                <h1 className="font-semibold text-gray-900 dark:text-white">
                  {info.name}
                </h1>
                <p className="text-xs text-gray-500">
                  Question {currentQuestion + 1} of {questions.length}
                </p>
              </div>
            </div>

            {/* Timer */}
            {timerConfig.showTimer && (
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                timer.timeRemaining < 300 
                  ? 'bg-red-100 text-red-600 timer-warning' 
                  : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
              }`}>
                <Clock className="w-5 h-5" />
                <span className="font-mono font-bold">{timer.formattedTime}</span>
              </div>
            )}
          </div>

          {/* Progress */}
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full progress-bar"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      {/* Question Navigation */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex flex-wrap gap-2">
          {questions.map((q, index) => {
            const isAnswered = answers.some(a => a.questionId === q.id)
            return (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(index)}
                className={`w-10 h-10 rounded-lg font-medium text-sm transition-all ${
                  index === currentQuestion
                    ? 'bg-blue-600 text-white'
                    : isAnswered
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                }`}
              >
                {index + 1}
              </button>
            )
          })}
        </div>
      </div>

      {/* Question Card */}
      <div className="max-w-4xl mx-auto px-4 pb-24">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="question-card"
        >
          {/* Question Text */}
          <div className="mb-6">
            <p className="text-lg text-gray-900 dark:text-white">
              {question.question || question.scenario || question.statement}
            </p>
          </div>

          {/* Question Image (if any) */}
          {'imageUrl' in question && question.imageUrl && (
            <div className="mb-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-xl">
              <div className="flex items-center justify-center text-gray-500">
                <ImageIcon className="w-12 h-12 mr-2" />
                <span>Image: {question.imageUrl}</span>
              </div>
            </div>
          )}

          {/* Options */}
          <div className="space-y-3">
            {'options' in question && question.options.map((option, index) => {
              const isSelected = answers.find(a => a.questionId === question.id)?.selectedOption === index
              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(question.id, index)}
                  className={`option-button ${isSelected ? 'selected' : ''}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-medium ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-gray-300 dark:border-gray-500'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span>{option.text || option}</span>
                  </div>
                </button>
              )
            })}

            {'responses' in question && question.responses.map((response) => {
              const isSelected = answers.find(a => a.questionId === question.id)?.selectedOption === response.option
              return (
                <button
                  key={response.option}
                  onClick={() => handleAnswer(question.id, response.option)}
                  className={`option-button ${isSelected ? 'selected' : ''}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-medium ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-gray-300 dark:border-gray-500'
                    }`}>
                      {response.option}
                    </div>
                    <span>{response.text}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
            className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={submitted}
              className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {submitted ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Submit</span>
                </>
              )}
            </button>
          ) : (
            <button
              onClick={() => setCurrentQuestion(prev => Math.min(questions.length - 1, prev + 1))}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <span>Next</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
