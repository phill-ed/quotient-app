"use client"

import { useState } from 'react'
import { 
  Search, 
  Filter, 
  Download, 
  Mail,
  Eye,
  MoreVertical,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  Brain,
  ChevronDown
} from 'lucide-react'

// Sample users data with complete information
const usersData = [
  {
    id: 1,
    name: 'Ahmad Rizki',
    email: 'ahmad.rizki@email.com',
    phone: '+62812345678',
    birthdate: '1990-05-15',
    registeredAt: '2026-01-15',
    paymentStatus: 'paid',
    paymentAmount: 'Rp 100,000',
    paymentMethod: 'Midtrans',
    assessments: [
      { quotient: 'IQ', status: 'completed', score: 78, completedAt: '2026-01-16' },
      { quotient: 'EQ', status: 'completed', score: 82, completedAt: '2026-01-17' },
      { quotient: 'SQ', status: 'completed', score: 75, completedAt: '2026-01-18' },
      { quotient: 'AQ', status: 'completed', score: 80, completedAt: '2026-01-19' },
      { quotient: 'Social', status: 'completed', score: 77, completedAt: '2026-01-20' }
    ],
    avgScore: 78.4,
    totalTime: '2h 45m'
  },
  {
    id: 2,
    name: 'Siti Nurhaliza',
    email: 'siti.nurhaliza@email.com',
    phone: '+62823456789',
    birthdate: '1985-08-22',
    registeredAt: '2026-01-20',
    paymentStatus: 'paid',
    paymentAmount: 'Rp 150,000',
    paymentMethod: 'Bank Transfer',
    assessments: [
      { quotient: 'IQ', status: 'completed', score: 85, completedAt: '2026-01-21' },
      { quotient: 'EQ', status: 'completed', score: 88, completedAt: '2026-01-22' },
      { quotient: 'SQ', status: 'completed', score: 82, completedAt: '2026-01-23' },
      { quotient: 'AQ', status: 'completed', score: 90, completedAt: '2026-01-24' },
      { quotient: 'Social', status: 'completed', score: 80, completedAt: '2026-01-25' }
    ],
    avgScore: 85,
    totalTime: '2h 30m'
  },
  {
    id: 3,
    name: 'Budi Santoso',
    email: 'budi.santoso@email.com',
    phone: '+62834567890',
    birthdate: '1992-03-10',
    registeredAt: '2026-02-01',
    paymentStatus: 'paid',
    paymentAmount: 'Rp 50,000',
    paymentMethod: 'Credit Card',
    assessments: [
      { quotient: 'IQ', status: 'completed', score: 65, completedAt: '2026-02-02' },
      { quotient: 'EQ', status: 'in_progress', score: null, completedAt: null }
    ],
    avgScore: 65,
    totalTime: '45m'
  },
  {
    id: 4,
    name: 'Dewi Lestari',
    email: 'dewi.lestari@email.com',
    phone: '+62845678901',
    birthdate: '1988-11-28',
    registeredAt: '2026-02-05',
    paymentStatus: 'paid',
    paymentAmount: 'Rp 100,000',
    paymentMethod: 'Midtrans',
    assessments: [
      { quotient: 'IQ', status: 'completed', score: 72, completedAt: '2026-02-06' },
      { quotient: 'EQ', status: 'completed', score: 78, completedAt: '2026-02-07' },
      { quotient: 'SQ', status: 'completed', score: 70, completedAt: '2026-02-08' },
      { quotient: 'AQ', status: 'completed', score: 68, completedAt: '2026-02-09' }
    ],
    avgScore: 72,
    totalTime: '2h 15m'
  },
  {
    id: 5,
    name: 'Eko Prasetyo',
    email: 'eko.prasetyo@email.com',
    phone: '+62856789012',
    birthdate: '1995-07-12',
    registeredAt: '2026-02-10',
    paymentStatus: 'pending',
    paymentAmount: 'Rp 50,000',
    paymentMethod: null,
    assessments: [
      { quotient: 'IQ', status: 'pending', score: null, completedAt: null }
    ],
    avgScore: 0,
    totalTime: '0m'
  },
  {
    id: 6,
    name: 'Fitri Amelia',
    email: 'fitri.amelia@email.com',
    phone: '+62867890123',
    birthdate: '1993-09-05',
    registeredAt: '2026-02-11',
    paymentStatus: 'paid',
    paymentAmount: 'Rp 100,000',
    paymentMethod: 'Midtrans',
    assessments: [
      { quotient: 'IQ', status: 'completed', score: 80, completedAt: '2026-02-12' },
      { quotient: 'EQ', status: 'completed', score: 75, completedAt: '2026-02-12' },
      { quotient: 'SQ', status: 'completed', score: 85, completedAt: '2026-02-12' },
      { quotient: 'AQ', status: 'completed', score: 72, completedAt: '2026-02-12' },
      { quotient: 'Social', status: 'completed', score: 78, completedAt: '2026-02-12' }
    ],
    avgScore: 78,
    totalTime: '2h 20m'
  }
]

const quotientLabels: Record<string, { name: string; icon: string }> = {
  IQ: { name: 'Intelligence', icon: '🧠' },
  EQ: { name: 'Emotional', icon: '💜' },
  SQ: { name: 'Spiritual', icon: '✨' },
  AQ: { name: 'Adversity', icon: '🛡️' },
  Social: { name: 'Social', icon: '👥' }
}

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [paymentFilter, setPaymentFilter] = useState('all')
  const [selectedUser, setSelectedUser] = useState<typeof usersData[0] | null>(null)
  const [showUserModal, setShowUserModal] = useState(false)

  const filteredUsers = usersData.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPayment = paymentFilter === 'all' || user.paymentStatus === paymentFilter
    return matchesSearch && matchesPayment
  })

  const getScoreColor = (score: number | null) => {
    if (score === null) return 'text-gray-400'
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-blue-600'
    return 'text-orange-600'
  }

  const handleViewUser = (user: typeof usersData[0]) => {
    setSelectedUser(user)
    setShowUserModal(true)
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
          <a href="/admin/users" className="flex items-center space-x-3 px-4 py-3 bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 rounded-lg">
            <Users className="w-5 h-5" />
            <span>Users & Evaluations</span>
          </a>
          <a href="/admin/questions" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 rounded-lg">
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
              Users & Evaluations
            </h1>
            <p className="text-gray-500">Manage users and view their assessment results</p>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Download className="w-5 h-5" />
            <span>Export CSV</span>
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-64 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
              />
            </div>

            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Payment Status</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-slate-700/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Assessments</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Avg Score</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Payment</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Registered</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-1">
                        {['IQ', 'EQ', 'SQ', 'AQ', 'Social'].map((q) => {
                          const assessment = user.assessments.find(a => a.quotient === q)
                          return (
                            <span
                              key={q}
                              className={`px-2 py-1 text-xs rounded ${
                                assessment?.status === 'completed'
                                  ? 'bg-green-100 text-green-700'
                                  : assessment?.status === 'in_progress'
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-gray-100 text-gray-400'
                              }`}
                              title={`${q}: ${assessment?.status || 'not started'}`}
                            >
                              {quotientLabels[q].icon}
                            </span>
                          )
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-semibold ${getScoreColor(user.avgScore)}`}>
                        {user.avgScore}%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${
                          user.paymentStatus === 'paid'
                            ? 'bg-green-100 text-green-700'
                            : user.paymentStatus === 'pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {user.paymentStatus === 'paid' && <CheckCircle className="w-3 h-3 mr-1" />}
                          {user.paymentStatus === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                          {user.paymentStatus === 'failed' && <XCircle className="w-3 h-3 mr-1" />}
                          {user.paymentStatus}
                        </span>
                        <span className="text-sm text-gray-500">{user.paymentAmount}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {user.registeredAt}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleViewUser(user)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Send Email"
                        >
                          <Mail className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                          <MoreVertical className="w-5 h-5" />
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
              Showing {filteredUsers.length} of {usersData.length} users
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                Previous
              </button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded-lg">1</button>
              <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                2
              </button>
              <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                Next
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* User Detail Modal */}
      {showUserModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  User Details
                </h2>
                <button
                  onClick={() => setShowUserModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Personal Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500">Full Name</label>
                  <p className="font-semibold text-gray-900 dark:text-white">{selectedUser.name}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Email</label>
                  <p className="font-semibold text-gray-900 dark:text-white">{selectedUser.email}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Phone</label>
                  <p className="font-semibold text-gray-900 dark:text-white">{selectedUser.phone}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Birthdate</label>
                  <p className="font-semibold text-gray-900 dark:text-white">{selectedUser.birthdate}</p>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-gray-50 dark:bg-slate-700/50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                  <DollarSign className="w-5 h-5 mr-2" />
                  Payment Information
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm text-gray-500">Status</label>
                    <p className={`font-semibold ${
                      selectedUser.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'
                    }`}>
                      {selectedUser.paymentStatus.toUpperCase()}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Amount</label>
                    <p className="font-semibold text-gray-900 dark:text-white">{selectedUser.paymentAmount}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Method</label>
                    <p className="font-semibold text-gray-900 dark:text-white">{selectedUser.paymentMethod || '-'}</p>
                  </div>
                </div>
              </div>

              {/* Assessment Results */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                  <Brain className="w-5 h-5 mr-2" />
                  Assessment Results
                </h3>
                <div className="space-y-3">
                  {selectedUser.assessments.map((assessment) => (
                    <div
                      key={assessment.quotient}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{quotientLabels[assessment.quotient].icon}</span>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {quotientLabels[assessment.quotient].name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {assessment.completedAt || 'Not completed'}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-xl font-bold ${getScoreColor(assessment.score)}`}>
                          {assessment.score !== null ? `${assessment.score}%` : '-'}
                        </p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          assessment.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : assessment.status === 'in_progress'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}>
                          {assessment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    Total Time: {selectedUser.totalTime}
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-gray-500">Average Score: </span>
                    <span className="text-xl font-bold text-blue-600">{selectedUser.avgScore}%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-3">
              <button
                onClick={() => setShowUserModal(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Close
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                <Mail className="w-4 h-4" />
                <span>Send Results Email</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
