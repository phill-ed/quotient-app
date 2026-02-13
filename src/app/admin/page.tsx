"use client"

import { useState } from 'react'
import Link from 'next/link'
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  BarChart3, 
  Settings,
  Timer,
  Bell,
  Search,
  LogOut,
  Brain,
  TrendingUp,
  DollarSign,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react'

const stats = [
  { 
    label: 'Total Users', 
    value: '1,234', 
    icon: <Users className="w-6 h-6" />, 
    change: '+12%',
    color: 'bg-blue-100 text-blue-600'
  },
  { 
    label: 'Completed Assessments', 
    value: '3,456', 
    icon: <Brain className="w-6 h-6" />, 
    change: '+8%',
    color: 'bg-purple-100 text-purple-600'
  },
  { 
    label: 'Revenue', 
    value: 'Rp 45.6M', 
    icon: <DollarSign className="w-6 h-6" />, 
    change: '+25%',
    color: 'bg-green-100 text-green-600'
  },
  { 
    label: 'Avg. Score', 
    value: '72%', 
    icon: <TrendingUp className="w-6 h-6" />, 
    change: '+3%',
    color: 'bg-orange-100 text-orange-600'
  }
]

const recentUsers = [
  { id: 1, name: 'Ahmad Rizki', email: 'ahmad@email.com', quotients: 3, avgScore: 78, status: 'completed', date: '2026-02-13' },
  { id: 2, name: 'Siti Nurhaliza', email: 'siti@email.com', quotients: 5, avgScore: 85, status: 'completed', date: '2026-02-13' },
  { id: 3, name: 'Budi Santoso', email: 'budi@email.com', quotients: 2, avgScore: 65, status: 'in_progress', date: '2026-02-13' },
  { id: 4, name: 'Dewi Lestari', email: 'dewi@email.com', quotients: 4, avgScore: 72, status: 'completed', date: '2026-02-12' },
  { id: 5, name: 'Eko Prasetyo', email: 'eko@email.com', quotients: 1, avgScore: 68, status: 'pending', date: '2026-02-12' },
]

const recentPayments = [
  { id: 'ORD-001', user: 'Ahmad Rizki', amount: 'Rp 100,000', status: 'success', date: '2026-02-13' },
  { id: 'ORD-002', user: 'Siti Nurhaliza', amount: 'Rp 150,000', status: 'success', date: '2026-02-13' },
  { id: 'ORD-003', user: 'Budi Santoso', amount: 'Rp 50,000', status: 'pending', date: '2026-02-13' },
  { id: 'ORD-004', user: 'Dewi Lestari', amount: 'Rp 100,000', status: 'success', date: '2026-02-12' },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'users', label: 'Users & Evaluations', icon: <Users className="w-5 h-5" /> },
    { id: 'questions', label: 'Questions', icon: <FileText className="w-5 h-5" /> },
    { id: 'timer', label: 'Timer Settings', icon: <Timer className="w-5 h-5" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ]

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-gray-700">
        <div className="p-6">
          <Link href="/landing" className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              Quotient Admin
            </span>
          </Link>
        </div>

        <nav className="mt-6 px-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.id
                  ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                  : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
          <Link href="/landing" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Admin Dashboard
            </h1>
            <p className="text-gray-500">Manage your Quotient Assessment Platform</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
              />
            </div>
            <button className="p-2 relative text-gray-600 dark:text-gray-400">
              <Bell className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
              A
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  {stat.icon}
                </div>
                <span className="text-green-500 text-sm font-medium">{stat.change}</span>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Recent Users & Payments */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Recent Users
                </h2>
                <Link href="/admin/users" className="text-sm text-blue-600 hover:text-blue-700">
                  View All →
                </Link>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-slate-700/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quotients</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg Score</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {recentUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">{user.quotients}/5</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{user.avgScore}%</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${
                          user.status === 'completed' 
                            ? 'bg-green-100 text-green-700'
                            : user.status === 'in_progress'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {user.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                          {user.status === 'in_progress' && <Clock className="w-3 h-3 mr-1" />}
                          {user.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                          {user.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Payments */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Recent Payments
                </h2>
                <Link href="/admin/analytics" className="text-sm text-blue-600 hover:text-blue-700">
                  View All →
                </Link>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-slate-700/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {recentPayments.map((payment) => (
                    <tr key={payment.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                        {payment.id}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">{payment.user}</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                        {payment.amount}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${
                          payment.status === 'success' 
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {payment.status === 'success' && <CheckCircle className="w-3 h-3 mr-1" />}
                          {payment.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                          {payment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
