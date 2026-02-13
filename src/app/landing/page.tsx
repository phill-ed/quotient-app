"use client"

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Brain, 
  Heart, 
  Sparkles, 
  Shield, 
  Users, 
  ArrowRight,
  CheckCircle,
  Clock,
  Target,
  TrendingUp
} from 'lucide-react'

export default function LandingPage() {
  const quotients = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'Intelligence (IQ)',
      subtitle: 'Cognitive Abilities',
      description: 'Measure your logical reasoning, verbal comprehension, and problem-solving skills.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Emotional (EQ)',
      subtitle: 'Emotional Intelligence',
      description: 'Understand your emotional awareness, regulation, and social skills.',
      color: 'bg-pink-100 text-pink-600'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Spiritual (SQ)',
      subtitle: 'Spiritual Intelligence',
      description: 'Explore your sense of meaning, purpose, and existential reasoning.',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Adversity (AQ)',
      subtitle: 'Resilience Quotient',
      description: 'Assess your ability to handle challenges and bounce back from setbacks.',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Social (SQ)',
      subtitle: 'Social Intelligence',
      description: 'Evaluate your communication, empathy, and relationship management.',
      color: 'bg-teal-100 text-teal-600'
    }
  ]

  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Timed Assessments',
      description: 'Configure timer settings from admin dashboard'
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Detailed Analysis',
      description: 'Get comprehensive results with dimension breakdowns'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Progress Tracking',
      description: 'Monitor your growth over time'
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Image Support',
      description: 'Text, image, or combination questions'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                Quotient App
              </span>
            </div>
            <Link
              href="/registration"
              className="btn-primary flex items-center space-x-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Discover Your True Potential</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Know Yourself
              <span className="text-blue-600"> Better</span>
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
              Comprehensive assessments for Intelligence, Emotional, Spiritual, Adversity, 
              and Social quotients. Get detailed analysis and personalized insights.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/registration" className="btn-primary flex items-center space-x-2">
                <span>Start Assessment</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="#quotients" className="btn-secondary flex items-center space-x-2">
                <span>Learn More</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <div className="text-blue-600">{feature.icon}</div>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quotients */}
      <section id="quotients" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Five Dimensions of Intelligence
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive assessments covering all aspects of human intelligence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quotients.map((q, index) => (
              <motion.div
                key={q.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card card-hover"
              >
                <div className={`w-16 h-16 ${q.color} rounded-2xl flex items-center justify-center mb-4`}>
                  {q.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                  {q.title}
                </h3>
                <p className="text-sm text-blue-600 mb-3">{q.subtitle}</p>
                <p className="text-gray-600 dark:text-gray-400">
                  {q.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Discover Your True Potential?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Take our comprehensive assessments and get detailed insights about yourself.
          </p>
          <Link
            href="/registration"
            className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Brain className="w-6 h-6 text-blue-500" />
              <span className="font-semibold text-white">Quotient App</span>
            </div>
            <p className="text-sm">
              © 2026 Quotient App. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
