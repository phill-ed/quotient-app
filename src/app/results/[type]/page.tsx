"use client"

import { useState } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Trophy, 
  Brain, 
  Heart, 
  Sparkles, 
  Shield, 
  Users,
  ArrowRight,
  Download,
  Share2,
  RotateCcw,
  Home,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  FileText
} from 'lucide-react'
import { generateResultsPDF } from '@/lib/pdf-generator'

const quotientInfo: Record<string, { name: string; description: string; icon: string; color: string; dimensions?: any[] }> = {
  IQ: { 
    name: 'Intelligence', 
    description: 'Cognitive Abilities', 
    icon: '🧠', 
    color: 'bg-blue-100 text-blue-600',
    dimensions: [
      { name: 'Verbal', score: 75 },
      { name: 'Logical', score: 70 },
      { name: 'Mathematical', score: 80 },
      { name: 'Spatial', score: 65 }
    ]
  },
  EQ: { 
    name: 'Emotional', 
    description: 'Emotional Intelligence', 
    icon: '💜', 
    color: 'bg-pink-100 text-pink-600',
    dimensions: [
      { name: 'Self-Awareness', score: 72 },
      { name: 'Self-Regulation', score: 68 },
      { name: 'Motivation', score: 80 },
      { name: 'Empathy', score: 75 },
      { name: 'Social Skills', score: 70 }
    ]
  },
  SQ_Spiritual: { 
    name: 'Spiritual', 
    description: 'Spiritual Intelligence', 
    icon: '✨', 
    color: 'bg-purple-100 text-purple-600',
    dimensions: [
      { name: 'Meaning', score: 78 },
      { name: 'Purpose', score: 72 },
      { name: 'Values', score: 80 },
      { name: 'Mindfulness', score: 65 },
      { name: 'Existential', score: 70 }
    ]
  },
  AQ: { 
    name: 'Adversity', 
    description: 'Resilience Quotient', 
    icon: '🛡️', 
    color: 'bg-orange-100 text-orange-600',
    dimensions: [
      { name: 'Control', score: 75 },
      { name: 'Ownership', score: 68 },
      { name: 'Reach', score: 72 },
      { name: 'Endurance', score: 80 }
    ]
  },
  SQ_Social: { 
    name: 'Social', 
    description: 'Social Intelligence', 
    icon: '👥', 
    color: 'bg-teal-100 text-teal-600',
    dimensions: [
      { name: 'Social Awareness', score: 70 },
      { name: 'Communication', score: 75 },
      { name: 'Empathy', score: 78 },
      { name: 'Relationships', score: 72 },
      { name: 'Conflict Resolution', score: 68 }
    ]
  }
}

const getScoreLevel = (score: number) => {
  if (score >= 81) return { label: 'Very High', color: 'text-green-600', bg: 'bg-green-100' }
  if (score >= 61) return { label: 'High', color: 'text-blue-600', bg: 'bg-blue-100' }
  if (score >= 41) return { label: 'Average', color: 'text-yellow-600', bg: 'bg-yellow-100' }
  if (score >= 21) return { label: 'Low', color: 'text-orange-600', bg: 'bg-orange-100' }
  return { label: 'Very Low', color: 'text-red-600', bg: 'bg-red-100' }
}

export default function ResultsPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const quotientType = params.type as string
  const score = parseInt(searchParams.get('score') || '0')
  
  const info = quotientInfo[quotientType] || quotientInfo['IQ']
  const level = getScoreLevel(score)
  const [activeTab, setActiveTab] = useState('overview')

  // Get user's selected quotients from localStorage
  const [nextQuotients, setNextQuotients] = useState<string[]>([])
  
  useEffect(() => {
    const userData = localStorage.getItem('userData')
    if (userData) {
      const data = JSON.parse(userData)
      const currentIndex = data.selectedQuotients?.indexOf(quotientType) || 0
      setNextQuotients(data.selectedQuotients?.slice(currentIndex + 1) || [])
    }
  }, [quotientType])

  const dimensionScores = info.dimensions || []

  const getFeedback = (score: number, dimension: string) => {
    if (score >= 80) return {
      title: 'Excellent',
      description: `Your ${dimension.toLowerCase()} is exceptional. You demonstrate strong capabilities in this area.`,
      icon: <Trophy className="w-6 h-6 text-green-500" />
    }
    if (score >= 60) return {
      title: 'Good',
      description: `Your ${dimension.toLowerCase()} is well-developed. Keep practicing to improve further.`,
      icon: <TrendingUp className="w-6 h-6 text-blue-500" />
    }
    if (score >= 40) return {
      title: 'Average',
      description: `Your ${dimension.toLowerCase()} is at a moderate level. There is room for improvement.`,
      icon: <TrendingUp className="w-6 h-6 text-yellow-500" />
    }
    return {
      title: 'Needs Work',
      description: `Your ${dimension.toLowerCase()} could use some attention. Consider focused practice.`,
      icon: <AlertCircle className="w-6 h-6 text-orange-500" />
    }
  }


  // Handle PDF Download
  const handleDownloadPDF = () => {
    const userData = localStorage.getItem('userData')
    const user = userData ? JSON.parse(userData) : { name: 'User', email: 'user@email.com' }

    
    generateResultsPDF({
      userName: user.name || 'User',
      userEmail: user.email || 'user@email.com',
      assessmentDate: new Date().toLocaleDateString(),
      quotientType: quotientType,
      quotientName: info.name,
      overallScore: score,
      level: level.label,
      dimensions: dimensionScores,
      recommendations: dimensionScores.filter(d => d.score < 70).map(d => d.name + ' needs more practice'),
      strengths: dimensionScores.filter(d => d.score >= 70).map(d => d.name + ' is a strength'),
      areasForImprovement: dimensionScores.filter(d => d.score < 70).map(d => 'Focus on improving ' + d.name)
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-4xl">
              {info.icon}
            </div>
            <h1 className="text-3xl font-bold mb-2">
              {info.name} Assessment Results
            </h1>
            <p className="text-blue-200">{info.description}</p>
          </motion.div>
        </div>
      </header>

      {/* Score Card */}
      <div className="max-w-4xl mx-auto -mt-8 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Score Circle */}
            <div className="relative">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="12"
                  strokeDasharray={`${score * 4.4} 440`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">
                  {score}%
                </span>
                <span className={`text-sm font-medium ${level.color}`}>
                  {level.label}
                </span>
              </div>
            </div>

            {/* Score Info */}
            <div className="flex-1 text-center md:text-left">
              <div className={`inline-flex items-center px-4 py-2 rounded-full ${level.bg} ${level.color} font-medium mb-4`}>
                <Trophy className="w-4 h-4 mr-2" />
                {level.label} Score
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {score >= 80 
                  ? 'Outstanding performance! You demonstrate exceptional abilities in this quotient.'
                  : score >= 60
                  ? 'Great job! You have solid capabilities with room for further development.'
                  : score >= 40
                  ? 'Good effort! This quotient shows potential for improvement.'
                  : 'Keep practicing! Every skill can be developed with focused effort.'}
              </p>

              <div className="flex flex-wrap gap-3">
                <button onClick={handleDownloadPDF} className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Dimension Breakdown */}
      {dimensionScores.length > 0 && (
        <div className="max-w-4xl mx-auto mt-8 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Dimension Breakdown
            </h2>

            <div className="space-y-6">
              {dimensionScores.map((dim, index) => {
                const feedback = getFeedback(dim.score, dim.name)
                return (
                  <motion.div
                    key={dim.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        {feedback.icon}
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {dim.name}
                          </h3>
                          <p className="text-sm text-gray-500">{feedback.title}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`text-xl font-bold ${getScoreLevel(dim.score).color}`}>
                          {dim.score}%
                        </span>
                      </div>
                    </div>
                    
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getScoreLevel(dim.score).bg}`}
                        style={{ width: `${dim.score}%` }}
                      />
                    </div>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                      {feedback.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      )}

      {/* Recommendations */}
      <div className="max-w-4xl mx-auto mt-8 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            💡 Recommendations
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <h3 className="font-semibold text-green-800 dark:text-green-300 mb-2">
                ✅ Strengths
              </h3>
              <ul className="text-sm text-green-700 dark:text-green-400 space-y-1">
                {dimensionScores
                  .filter(d => d.score >= 70)
                  .map(d => (
                    <li key={d.name}>• {d.name} ({d.score}%)</li>
                  ))}
              </ul>
            </div>
            
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                🎯 Focus Areas
              </h3>
              <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1">
                {dimensionScores
                  .filter(d => d.score < 70)
                  .sort((a, b) => a.score - b.score)
                  .map(d => (
                    <li key={d.name}>• {d.name} ({d.score}%)</li>
                  ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Next Actions */}
      <div className="max-w-4xl mx-auto mt-8 px-4 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg p-8 text-white text-center"
        >
          <h2 className="text-2xl font-bold mb-4">
            Continue Your Journey
          </h2>
          <p className="text-blue-100 mb-6">
            Complete more assessments to get a complete picture of your abilities.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {nextQuotients.length > 0 ? (
              nextQuotients.slice(0, 3).map((q, index) => (
                <Link
                  key={q}
                  href={`/assessment/${q}`}
                  className={`flex items-center space-x-2 px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors ${
                    index === 0 ? 'animate-pulse' : ''
                  }`}
                >
                  <span>
                    {quotientInfo[q]?.icon} {quotientInfo[q]?.name}
                  </span>
                  {index === 0 && <ArrowRight className="w-4 h-4" />}
                </Link>
              ))
            ) : (
              <Link
                href="/landing"
                className="flex items-center space-x-2 px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors"
              >
                <Home className="w-5 h-5" />
                <span>Back to Home</span>
              </Link>
            )}
          </div>

          {nextQuotients.length > 3 && (
            <p className="text-blue-200 mt-4 text-sm">
              +{nextQuotients.length - 3} more assessments available
            </p>
          )}
        </motion.div>
      </div>
    </div>
  )
}
