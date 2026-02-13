"use client"

import { useState } from 'react'
import { TimerConfig, defaultTimerConfig } from '@/types/timer'
import { Clock, Save, Settings, AlertCircle } from 'lucide-react'

export default function TimerSettingsPage() {
  const [configs, setConfigs] = useState<TimerConfig[]>(defaultTimerConfig)
  const [saved, setSaved] = useState(false)

  const quotientInfo = [
    { type: 'IQ', name: 'Intelligence Quotient', questions: 20, avgTimePerQ: 90 },
    { type: 'EQ', name: 'Emotional Quotient', questions: 25, avgTimePerQ: 60 },
    { type: 'SQ_Spiritual', name: 'Spiritual Quotient', questions: 25, avgTimePerQ: 60 },
    { type: 'AQ', name: 'Adversity Quotient', questions: 20, avgTimePerQ: 60 },
    { type: 'SQ_Social', name: 'Social Quotient', questions: 25, avgTimePerQ: 60 },
  ]

  const updateConfig = (quotientType: string, updates: Partial<TimerConfig>) => {
    setConfigs(prev => prev.map(c => 
      c.quotientType === quotientType ? { ...c, ...updates } : c
    ))
    setSaved(false)
  }

  const handleSave = () => {
    // Save to database/API
    console.log('Saving timer configs:', configs)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              ⏱️ Timer Configuration
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Configure assessment timers for each quotient type
            </p>
          </div>
          <button
            onClick={handleSave}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Save className="w-5 h-5" />
            <span>{saved ? 'Saved!' : 'Save Changes'}</span>
          </button>
        </div>

        <div className="space-y-6">
          {configs.map((config) => {
            const info = quotientInfo.find(q => q.type === config.quotientType)
            const suggestedTime = Math.ceil((info?.questions || 0) * (info?.avgTimePerQ || 60) / 60)

            return (
              <div
                key={config.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {info?.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {info?.questions} questions • Suggested: {suggestedTime} minutes
                    </p>
                  </div>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.enabled}
                      onChange={(e) => updateConfig(config.quotientType, { enabled: e.target.checked })}
                      className="w-5 h-5 rounded text-blue-600"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {config.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </label>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {/* Time Limit */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <Clock className="w-4 h-4 inline mr-1" />
                      Time Limit (minutes)
                    </label>
                    <input
                      type="number"
                      value={config.timeLimit}
                      onChange={(e) => updateConfig(config.quotientType, { 
                        timeLimit: parseInt(e.target.value) || 1 
                      })}
                      min="1"
                      max="180"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>

                  {/* Warning At */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <AlertCircle className="w-4 h-4 inline mr-1" />
                      Warning At (minutes remaining)
                    </label>
                    <input
                      type="number"
                      value={config.warningAt}
                      onChange={(e) => updateConfig(config.quotientType, { 
                        warningAt: parseInt(e.target.value) || 1 
                      })}
                      min="1"
                      max={config.timeLimit - 1}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>

                  {/* Auto Submit */}
                  <div className="flex items-end">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.autoSubmit}
                        onChange={(e) => updateConfig(config.quotientType, { autoSubmit: e.target.checked })}
                        className="w-5 h-5 rounded text-blue-600"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-submit when time's up
                      </span>
                    </label>
                  </div>
                </div>

                {/* Show Timer Option */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.showTimer}
                      onChange={(e) => updateConfig(config.quotientType, { showTimer: e.target.checked })}
                      className="w-5 h-5 rounded text-blue-600"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Show timer during assessment
                    </span>
                  </label>
                </div>
              </div>
            )
          })}
        </div>

        {/* Summary */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-4">
            📊 Total Assessment Time
          </h3>
          <div className="grid md:grid-cols-5 gap-4 text-center">
            {configs.map((config) => {
              const info = quotientInfo.find(q => q.type === config.quotientType)
              return (
                <div key={config.id} className="bg-white dark:bg-gray-800 rounded-lg p-4">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {config.enabled ? config.timeLimit : '—'}
                  </div>
                  <div className="text-sm text-gray-500">{info?.type}</div>
                </div>
              )
            })}
          </div>
          <div className="mt-4 text-center">
            <span className="text-lg font-semibold text-blue-900 dark:text-blue-300">
              Total: {configs.filter(c => c.enabled).reduce((acc, c) => acc + c.timeLimit, 0)} minutes
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
