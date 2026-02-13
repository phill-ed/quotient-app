"use client"

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  Lock, 
  CreditCard, 
  CheckCircle, 
  Shield, 
  Globe,
  ArrowLeft,
  Loader2
} from 'lucide-react'
import { loadStripe } from '@stripe/stripe-js'
import { pricingPlans } from '@/lib/stripe-config'

// Initialize Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder')

export default function PaymentPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const quotientType = searchParams.get('type') || 'all'
  const fromAssessment = searchParams.get('from') === 'assessment'

  const [selectedPlan, setSelectedPlan] = useState<'single' | 'all'>('single')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handlePayment = async () => {
    setIsLoading(true)
    setError('')

    try {
      // Create checkout session
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plan: selectedPlan,
          quotientType,
          successUrl: `${window.location.origin}/results/${quotientType}?payment=success`,
          cancelUrl: `${window.location.origin}/payment?type=${quotientType}&canceled=true`,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create checkout session')
      }

      const { sessionId, url } = await response.json()

      // Redirect to Stripe Checkout
      if (url) {
        window.location.href = url
      } else if (sessionId) {
        const stripe = await stripePromise
        if (stripe) {
          const { error: stripeError } = await stripe.redirectToCheckout({ sessionId })
          if (stripeError) {
            throw new Error(stripeError.message)
          }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const skipPayment = () => {
    // For demo purposes, skip payment
    // In production, this should require authentication
    localStorage.setItem(`payment_${quotientType}`, 'paid')
    localStorage.setItem(`payment_plan_${quotientType}`, selectedPlan)
    router.push(`/results/${quotientType}?score=75`)
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={() => router.back()}
            className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl mb-6">
            <Lock className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Unlock Your Complete Results
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {fromAssessment 
              ? "You've completed the assessment! Choose a plan to view your detailed analysis and personalized recommendations."
              : "Get instant access to your comprehensive quotient analysis with detailed breakdowns, personalized recommendations, and downloadable PDF reports."
            }
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-12">
          {/* Single Quotient Plan */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`relative bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 cursor-pointer transition-all ${
              selectedPlan === 'single' 
                ? 'ring-2 ring-blue-600 scale-105' 
                : 'hover:scale-105'
            }`}
            onClick={() => setSelectedPlan('single')}
          >
            {selectedPlan === 'single' && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-600 text-white text-sm font-medium px-4 py-1 rounded-full">
                  Selected
                </span>
              </div>
            )}
            
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {pricingPlans.single.name}
            </h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900 dark:text-white">
                ${pricingPlans.single.price}
              </span>
              <span className="text-gray-500 dark:text-gray-400"> USD</span>
            </div>
            
            <ul className="space-y-3 mb-8">
              {pricingPlans.single.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                </li>
              ))}
            </ul>

            <div className={`w-full py-3 rounded-lg text-center font-medium transition-all ${
              selectedPlan === 'single'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300'
            }`}>
              {selectedPlan === 'single' ? 'Selected' : 'Select Plan'}
            </div>
          </motion.div>

          {/* All Quotients Plan */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className={`relative bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 cursor-pointer transition-all ${
              selectedPlan === 'all'
                ? 'ring-2 ring-blue-600 scale-105'
                : 'hover:scale-105'
            }`}
            onClick={() => setSelectedPlan('all')}
          >
            {pricingPlans.all.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium px-4 py-1 rounded-full">
                  Most Popular
                </span>
              </div>
            )}
            
            {selectedPlan === 'all' && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-600 text-white text-sm font-medium px-4 py-1 rounded-full">
                  Selected
                </span>
              </div>
            )}
            
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {pricingPlans.all.name}
            </h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900 dark:text-white">
                ${pricingPlans.all.price}
              </span>
              <span className="text-gray-500 dark:text-gray-400"> USD</span>
              <span className="text-green-500 ml-2 text-sm">Save 40%</span>
            </div>
            
            <ul className="space-y-3 mb-8">
              {pricingPlans.all.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                </li>
              ))}
            </ul>

            <div className={`w-full py-3 rounded-lg text-center font-medium transition-all ${
              selectedPlan === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300'
            }`}>
              {selectedPlan === 'all' ? 'Selected' : 'Select Plan'}
            </div>
          </motion.div>
        </div>

        {/* Payment Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-md mx-auto"
        >
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-center mb-6">
              <Globe className="w-5 h-5 text-gray-400 mr-2" />
              <span className="text-sm text-gray-500 dark:text-gray-400">International Payment</span>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
              </div>
            )}

            <button
              onClick={handlePayment}
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium text-lg hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="w-5 h-5 mr-2" />
                  Pay ${selectedPlan === 'single' ? pricingPlans.single.price : pricingPlans.all.price} USD
                </>
              )}
            </button>

            <div className="mt-6 flex items-center justify-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center">
                <Shield className="w-4 h-4 mr-1" />
                Secure
              </div>
              <div className="flex items-center">
                <Lock className="w-4 h-4 mr-1" />
                Encrypted
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-slate-700">
              <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-4">Accepted Payment Methods</p>
              <div className="flex justify-center space-x-4">
                <div className="px-3 py-2 bg-gray-100 dark:bg-slate-700 rounded text-sm text-gray-600 dark:text-gray-300">
                  💳 Visa
                </div>
                <div className="px-3 py-2 bg-gray-100 dark:bg-slate-700 rounded text-sm text-gray-600 dark:text-gray-300">
                  💳 Mastercard
                </div>
                <div className="px-3 py-2 bg-gray-100 dark:bg-slate-700 rounded text-sm text-gray-600 dark:text-gray-300">
                  💳 Amex
                </div>
                <div className="px-3 py-2 bg-gray-100 dark:bg-slate-700 rounded text-sm text-gray-600 dark:text-gray-300">
                  🍎 Apple Pay
                </div>
              </div>
            </div>
          </div>

          {/* Demo Skip Button */}
          <button
            onClick={skipPayment}
            className="mt-6 w-full py-3 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm"
          >
            Skip payment (Demo Mode)
          </button>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="flex justify-center items-center space-x-8 text-sm text-gray-500 dark:text-gray-400">
            <span>🔒 256-bit SSL Encryption</span>
            <span>✅ PCI DSS Compliant</span>
            <span>🌍 Global Payment Processing</span>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
