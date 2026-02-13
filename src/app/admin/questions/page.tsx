"use client"

import { useState } from 'react'
import { 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Image as ImageIcon,
  Eye,
  MoreVertical,
  XCircle,
  CheckCircle,
  Upload
} from 'lucide-react'

// Sample questions data
const questionsData = [
  {
    id: 'iq-1',
    quotient: 'IQ',
    type: 'verbal',
    difficulty: 'easy',
    question: 'Choose the word that does NOT belong in the group:',
    options: ['Chair', 'Table', 'Desk', 'Furniture'],
    hasImage: false,
    usage: 1250,
    correctRate: 78
  },
  {
    id: 'iq-2',
    quotient: 'IQ',
    type: 'logical',
    difficulty: 'medium',
    question: 'Find the pattern: 2, 6, 12, 20, 30, ...',
    options: ['42', '36', '40', '44'],
    hasImage: false,
    usage: 980,
    correctRate: 65
  },
  {
    id: 'iq-3',
    quotient: 'IQ',
    type: 'spatial',
    difficulty: 'hard',
    question: '[Gambar] Which shape comes next in the pattern?',
    options: ['Image A', 'Image B', 'Image C', 'Image D'],
    hasImage: true,
    usage: 756,
    correctRate: 52
  },
  {
    id: 'eq-1',
    quotient: 'EQ',
    type: 'self_awareness',
    difficulty: 'medium',
    question: 'You receive critical feedback on a project. How do you typically react?',
    options: ['Defensive', 'Dismissive', 'Consider carefully', 'Appreciate it'],
    hasImage: false,
    usage: 1100,
    correctRate: 72
  },
  {
    id: 'sq-1',
    quotient: 'SQ',
    type: 'meaning',
    difficulty: 'medium',
    statement: 'I feel that my life has a deeper meaning beyond daily activities.',
    options: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'],
    hasImage: false,
    usage: 890,
    correctRate: 68
  },
  {
    id: 'aq-1',
    quotient: 'AQ',
    type: 'control',
    difficulty: 'medium',
    question: 'You face a major setback at work. You typically believe:',
    options: ['Nothing I can do', 'Some control', 'Moderate control', 'Complete control'],
    hasImage: false,
    usage: 720,
    correctRate: 58
  },
  {
    id: 'social-1',
    quotient: 'Social',
    type: 'communication',
    difficulty: 'medium',
    question: 'When explaining complex ideas, you:',
    options: ['Confuse people', 'Try but lose people', 'Explain clearly', 'Make it accessible'],
    hasImage: false,
    usage: 650,
    correctRate: 70
  }
]

const quotientOptions = [
  { value: 'all', label: 'All Quotients' },
  { value: 'IQ', label: '🧠 IQ - Intelligence' },
  { value: 'EQ', label: '💜 EQ - Emotional' },
  { value: 'SQ', label: '✨ SQ - Spiritual' },
  { value: 'AQ', label: '🛡️ AQ - Adversity' },
  { value: 'Social', label: '👥 Social' }
]

const typeOptions = [
  { value: 'all', label: 'All Types' },
  { value: 'verbal', label: 'Verbal' },
  { value: 'logical', label: 'Logical' },
  { value: 'mathematical', label: 'Mathematical' },
  { value: 'spatial', label: 'Spatial' },
  { value: 'self_awareness', label: 'Self-Awareness' },
  { value: 'self_regulation', label: 'Self-Regulation' },
  { value: 'motivation', label: 'Motivation' },
  { value: 'empathy', label: 'Empathy' },
  { value: 'meaning', label: 'Meaning' },
  { value: 'purpose', label: 'Purpose' },
  { value: 'values', label: 'Values' },
  { value: 'mindfulness', label: 'Mindfulness' },
  { value: 'existential', label: 'Existential' },
  { value: 'control', label: 'Control' },
  { value: 'ownership', label: 'Ownership' },
  { value: 'reach', label: 'Reach' },
  { value: 'endurance', label: 'Endurance' },
  { value: 'communication', label: 'Communication' },
  { value: 'relationship', label: 'Relationship' },
  { value: 'conflict', label: 'Conflict' }
]

const difficultyOptions = [
  { value: 'all', label: 'All Difficulties' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' }
]

export default function QuestionsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [quotientFilter, setQuotientFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [difficultyFilter, setDifficultyFilter] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedQuestion, setSelectedQuestion] = useState<typeof questionsData[0] | null>(null)

  const filteredQuestions = questionsData.filter(q => {
    const questionText = (q.question || q.statement || '').toLowerCase()
    const matchesSearch = questionText.includes(searchQuery.toLowerCase())
    const matchesQuotient = quotientFilter === 'all' || q.quotient === quotientFilter
    const matchesType = typeFilter === 'all' || q.type === typeFilter
    const matchesDifficulty = difficultyFilter === 'all' || q.difficulty === difficultyFilter
    return matchesSearch && matchesQuotient && matchesType && matchesDifficulty
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700'
      case 'medium': return 'bg-yellow-100 text-yellow-700'
      case 'hard': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getQuotientIcon = (quotient: string) => {
    switch (quotient) {
      case 'IQ': return '🧠'
      case 'EQ': return '💜'
      case 'SQ': return '✨'
      case 'AQ': return '🛡️'
      case 'Social': return '👥'
      default: return '📝'
    }
  }

  const getCorrectRateColor = (rate: number) => {
    if (rate >= 70) return 'text-green-600'
    if (rate >= 50) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-gray-700">
        <div className="p-6">
          <a href="/admin" className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">Quotient Admin</span>
          </a>
        </div>
        
        <nav className="mt-6 px-4 space-y-1">
          <a href="/admin" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 rounded-lg">
            <Filter className="w-5 h-5" />
            <span>Dashboard</span>
          </a>
          <a href="/admin/users" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 rounded-lg">
            <Users className="w-5 h-5" />
            <span>Users & Evaluations</span>
          </a>
          <a href="/admin/questions" className="flex items-center space-x-3 px-4 py-3 bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 rounded-lg">
            <FileText className="w-5 h-5" />
            <span>Questions</span>
          </a>
          <a href="/admin/timer" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 rounded-lg">
            <Timer className="w-5 h-5" />
            <span>Timer Settings</span>
          </a>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
          <a href="/landing" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:text-gray-900 dark:text-gray-400">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Question Bank
            </h1>
            <p className="text-gray-500">Manage questions across all quotients</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-5 h-5" />
            <span>Add Question</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">115</div>
            <div className="text-sm text-gray-500">Total Questions</div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm">
            <div className="text-2xl font-bold text-blue-600">25</div>
            <div className="text-sm text-gray-500">IQ Questions</div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm">
            <div className="text-2xl font-bold text-purple-600">25</div>
            <div className="text-sm text-gray-500">EQ Questions</div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm">
            <div className="text-2xl font-bold text-orange-600">20</div>
            <div className="text-sm text-gray-500">AQ Questions</div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm">
            <div className="text-2xl font-bold text-teal-600">45</div>
            <div className="text-sm text-gray-500">SQ Questions</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-64 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
              />
            </div>

            <select
              value={quotientFilter}
              onChange={(e) => setQuotientFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
            >
              {quotientOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
            >
              {typeOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>

            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
            >
              {difficultyOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Questions Table */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-slate-700/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Question</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Quotient</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Difficulty</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Usage</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Correct Rate</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredQuestions.map((q) => (
                  <tr key={q.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                    <td className="px-6 py-4">
                      <div className="max-w-md">
                        <p className="text-sm text-gray-900 dark:text-white truncate">
                          {q.question}
                        </p>
                        {q.hasImage && (
                          <span className="inline-flex items-center text-xs text-blue-600 mt-1">
                            <ImageIcon className="w-3 h-3 mr-1" />
                            Has image
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
                        <span className="mr-1">{getQuotientIcon(q.quotient)}</span>
                        {q.quotient}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 capitalize">
                      {q.type.replace(/_/g, ' ')}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(q.difficulty)}`}>
                        {q.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {q.usage.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-semibold ${getCorrectRateColor(q.correctRate)}`}>
                        {q.correctRate}%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedQuestion(q)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Edit">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Showing {filteredQuestions.length} questions
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                Previous
              </button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded-lg">1</button>
              <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                Next
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Add Question Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Add New Question
                </h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Quotient
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white">
                    {quotientOptions.filter(o => o.value !== 'all').map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Type
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white">
                    {typeOptions.filter(o => o.value !== 'all').map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Difficulty
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white">
                    {difficultyOptions.filter(o => o.value !== 'all').map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Question Text
                </label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                  rows={3}
                  placeholder="Enter your question..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <ImageIcon className="w-4 h-4 inline mr-2" />
                  Image (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Drag and drop an image or click to upload</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Options (Select correct answer)
                </label>
                <div className="space-y-2">
                  {['Option A', 'Option B', 'Option C', 'Option D'].map((opt, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <input type="radio" name="correct" className="w-4 h-4 text-blue-600" />
                      <input
                        type="text"
                        className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                        placeholder={opt}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                <CheckCircle className="w-4 h-4" />
                <span>Save Question</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Question Modal */}
      {selectedQuestion && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Question Details
                </h2>
                <button
                  onClick={() => setSelectedQuestion(null)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{getQuotientIcon(selectedQuestion.quotient)}</span>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded">
                  {selectedQuestion.quotient}
                </span>
                <span className={`px-2 py-1 text-sm font-medium rounded ${getDifficultyColor(selectedQuestion.difficulty)}`}>
                  {selectedQuestion.difficulty}
                </span>
              </div>

              <div>
                <label className="text-sm text-gray-500">Question</label>
                <p className="font-medium text-gray-900 dark:text-white">{selectedQuestion.question}</p>
              </div>

              <div>
                <label className="text-sm text-gray-500">Options</label>
                <div className="space-y-2 mt-1">
                  {selectedQuestion.options.map((opt, idx) => (
                    <div key={idx} className="flex items-center space-x-2 p-2 bg-gray-50 dark:bg-slate-700/50 rounded-lg">
                      <span className="w-6 h-6 flex items-center justify-center bg-gray-200 dark:bg-slate-600 rounded text-xs font-medium">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-gray-900 dark:text-white">{opt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-gray-50 dark:bg-slate-700/50 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedQuestion.usage.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-500">Times Used</div>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700/50 rounded-lg p-3 text-center">
                  <div className={`text-2xl font-bold ${getCorrectRateColor(selectedQuestion.correctRate)}`}>
                    {selectedQuestion.correctRate}%
                  </div>
                  <div className="text-sm text-gray-500">Correct Rate</div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedQuestion(null)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Close
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                <Edit className="w-4 h-4" />
                <span>Edit</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
