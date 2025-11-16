import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../store/AuthContext'
import { useAppStore } from '../store/appStore'
import { 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  Plus,
  TrendingUp,
  MapPin,
  Users
} from 'lucide-react'
import LoadingSpinner from '../components/ui/LoadingSpinner'

const Dashboard = () => {
  const { user } = useAuth()
  const { stats, fetchStats, loading } = useAppStore()

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  const statCards = [
    {
      title: 'Total Issues',
      value: stats.totalIssues || 0,
      icon: <AlertCircle className="w-6 h-6" />,
      color: 'bg-blue-500',
      link: '/issues'
    },
    {
      title: 'Resolved',
      value: stats.resolvedIssues || 0,
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'bg-green-500',
      link: '/issues?status=resolved'
    },
    {
      title: 'In Progress',
      value: stats.inProgressIssues || 0,
      icon: <Clock className="w-6 h-6" />,
      color: 'bg-yellow-500',
      link: '/issues?status=in-progress'
    },
    {
      title: 'Your Reports',
      value: stats.userIssues || 0,
      icon: <Users className="w-6 h-6" />,
      color: 'bg-purple-500',
      link: '/issues?user=me'
    }
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's what's happening with civic issues in your community.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, index) => (
            <Link
              key={index}
              to={card.link}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{card.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{card.value}</p>
                </div>
                <div className={`${card.color} text-white p-3 rounded-lg`}>
                  {card.icon}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Report Issue Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
              <TrendingUp className="w-6 h-6 text-gray-400" />
            </div>
            <div className="space-y-4">
              <Link
                to="/report-issue"
                className="flex items-center justify-between p-4 bg-nep-50 rounded-lg hover:bg-nep-100 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-nep-600 text-white p-2 rounded-lg">
                    <Plus className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Report New Issue</h3>
                    <p className="text-sm text-gray-600">Submit a civic issue with photos</p>
                  </div>
                </div>
              </Link>
              
              <Link
                to="/heatmap"
                className="flex items-center justify-between p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-600 text-white p-2 rounded-lg">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">View Heatmap</h3>
                    <p className="text-sm text-gray-600">See issues in your area</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {stats.recentIssues && stats.recentIssues.length > 0 ? (
                stats.recentIssues.map((issue, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-3 h-3 rounded-full ${
                      issue.status === 'resolved' ? 'bg-green-500' :
                      issue.status === 'in-progress' ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{issue.title}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(issue.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      issue.status === 'resolved' ? 'bg-green-100 text-green-800' :
                      issue.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {issue.status}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No recent activity</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard