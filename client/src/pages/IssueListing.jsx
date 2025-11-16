import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAppStore } from '../store/appStore'
import { Search, Filter, AlertCircle, Clock, CheckCircle } from 'lucide-react'
import LoadingSpinner from '../components/ui/LoadingSpinner'

const IssueListing = () => {
  const { filteredIssues, filters, setFilters, fetchIssues, loading } = useAppStore()

  useEffect(() => {
    fetchIssues()
  }, [fetchIssues])

  const statusConfig = {
    pending: { color: 'bg-yellow-100 text-yellow-800', icon: Clock },
    'in-progress': { color: 'bg-blue-100 text-blue-800', icon: AlertCircle },
    resolved: { color: 'bg-green-100 text-green-800', icon: CheckCircle }
  }

  const categories = [
    'Road & Transportation',
    'Water & Sanitation',
    'Electricity',
    'Waste Management',
    'Public Safety',
    'Healthcare',
    'Education',
    'Parks & Recreation',
    'Other'
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Reported Issues</h1>
          <p className="text-gray-600 mt-2">
            Browse and track civic issues in your community
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search issues..."
                value={filters.search}
                onChange={(e) => setFilters({ search: e.target.value })}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-nep-500 focus:border-nep-500"
              />
            </div>

            {/* Category Filter */}
            <select
              value={filters.category}
              onChange={(e) => setFilters({ category: e.target.value })}
              className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-nep-500 focus:border-nep-500"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={filters.status}
              onChange={(e) => setFilters({ status: e.target.value })}
              className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-nep-500 focus:border-nep-500"
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>

            {/* Date Filter */}
            <select
              value={filters.dateRange}
              onChange={(e) => setFilters({ dateRange: e.target.value })}
              className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-nep-500 focus:border-nep-500"
            >
              <option value="">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
        </div>

        {/* Issues List */}
        {loading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <div className="space-y-4">
            {filteredIssues.length > 0 ? (
              filteredIssues.map((issue) => {
                const StatusIcon = statusConfig[issue.status]?.icon || AlertCircle
                return (
                  <Link
                    key={issue._id}
                    to={`/issues/${issue._id}`}
                    className="block bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {issue.title}
                          </h3>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              statusConfig[issue.status]?.color || 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {issue.status}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3 line-clamp-2">
                          {issue.description}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="capitalize">{issue.category}</span>
                          <span>•</span>
                          <span>{issue.location}</span>
                          <span>•</span>
                          <span>
                            {new Date(issue.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      {issue.image && (
                        <img
                          src={issue.image}
                          alt={issue.title}
                          className="w-20 h-20 object-cover rounded-lg ml-4"
                        />
                      )}
                    </div>
                  </Link>
                )
              })
            ) : (
              <div className="text-center py-12">
                <AlertCircle className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-4 text-lg font-medium text-gray-900">No issues found</h3>
                <p className="mt-2 text-gray-600">
                  {filters.search || filters.category || filters.status
                    ? 'Try adjusting your filters'
                    : 'No issues have been reported yet'
                  }
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default IssueListing