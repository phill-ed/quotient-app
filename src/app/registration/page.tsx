"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  User, 
  Mail, 
  Calendar, 
  Phone, 
  ArrowRight,
  Check,
  Brain
} from 'lucide-react'

interface FormData {
  name: string
  email: string
  birthdate: string
  phone: string
}

export default function RegistrationPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    birthdate: '',
    phone: ''
  })
  const [selectedQuotients, setSelectedQuotients] = useState<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const allQuotients = [
    { id: 'IQ', name: 'Intelligence (IQ)', icon: '🧠', description: 'Cognitive abilities' },
    { id: 'EQ', name: 'Emotional (EQ)', icon: '💜', description: 'Emotional intelligence' },
    { id: 'SQ_Spiritual', name: 'Spiritual (SQ)', icon: '✨', description: 'Spiritual intelligence' },
    { id: 'AQ', name: 'Adversity (AQ)', icon: '🛡️', description: 'Resilience quotient' },
    { id: 'SQ_Social', name: 'Social (SQ)', icon: '👥', description: 'Social intelligence' }
  ]

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    if (!formData.birthdate) newErrors.birthdate = 'Birthdate is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2)
    }
  }

  const toggleQuotient = (id: string) => {
    setSelectedQuotients(prev => 
      prev.includes(id) 
        ? prev.filter(q => q !== id)
        : [...prev, id]
    )
  }

  const handleSubmit = async () => {
    if (selectedQuotients.length === 0) return
    
    setLoading(true)
    
    // Store in localStorage or create session
    localStorage.setItem('userData', JSON.stringify({
      ...formData,
      selectedQuotients
    }))
    
    // Navigate to first selected assessment
    const firstQuotient = selectedQuotients[0]
    router.push(`/assessment/${firstQuotient}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/landing" className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                Quotient App
              </span>
            </Link>
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <span>Step {step} of 2</span>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {step === 1 ? 'Personal Information' : 'Select Assessments'}
              </span>
              <span className="text-sm font-medium text-blue-600">
                {step === 1 ? '50%' : '100%'}
              </span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
              <div 
                className="h-full bg-blue-600 rounded-full transition-all duration-300"
                style={{ width: step === 1 ? '50%' : '100%' }}
              />
            </div>
          </div>

          {/* Step 1: Personal Info */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card"
            >
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Tell Us About Yourself
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                This helps us personalize your experience
              </p>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input"
                    placeholder="Enter your full name"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input"
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={formData.birthdate}
                    onChange={(e) => setFormData({ ...formData, birthdate: e.target.value })}
                    className="input"
                  />
                  {errors.birthdate && <p className="text-red-500 text-sm mt-1">{errors.birthdate}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="input"
                    placeholder="+62 812 3456 7890"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          )}

          {/* Step 2: Select Quotients */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card"
            >
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Choose Your Assessments
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Select which quotients you want to assess (you can do all)
              </p>

              <div className="space-y-4 mb-8">
                {allQuotients.map((q) => (
                  <button
                    key={q.id}
                    onClick={() => toggleQuotient(q.id)}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      selectedQuotients.includes(q.id)
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <span className="text-2xl">{q.icon}</span>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {q.name}
                          </h3>
                          <p className="text-sm text-gray-500">{q.description}</p>
                        </div>
                      </div>
                      {selectedQuotients.includes(q.id) && (
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {selectedQuotients.length === 0 && (
                <p className="text-center text-gray-500 mb-4">
                  Please select at least one assessment
                </p>
              )}

              <div className="flex space-x-4">
                <button
                  onClick={() => setStep(1)}
                  className="btn-secondary flex-1"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={selectedQuotients.length === 0 || loading}
                  className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Starting...</span>
                    </>
                  ) : (
                    <>
                      <span>Start Assessment</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* Back to Home */}
          <div className="mt-6 text-center">
            <Link href="/landing" className="text-gray-500 hover:text-gray-700">
              ← Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
