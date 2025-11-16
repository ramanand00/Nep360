import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../store/AuthContext'
import { MapPin, Calendar, User, AlertCircle, Clock, CheckCircle } from 'lucide-react'

const IssueDetails = () => {
  const { id } = useParams()
  const { user } = useAuth()

  // TODO: Fetch issue details by ID from API
  const issue = {
    _id: id,
    title: 'Sample Issue Title',
    description: 'This is a detailed description of the issue that needs to be resolved.',
    category: 'Road & Transportation',
    location: 'Kathmandu, Nepal',
    status: 'in-progress',
    urgency: 'high',
    image: 'https://via.placeholder.com/600x400',
    createdAt: new Date().toISOString(),
    user: {
      name: 'John Doe',
      email: 'john@example.com'
    },
    updates: [
      {
        status: 'pending',
        note: 'Issue reported',
        createdAt: new Date().toISOString(),
        updatedBy: 'John Doe'
      },
      {
        status: 'in-progress',
        note: 'Under review by municipality',
        createdAt: new Date().toISOString(),
        updatedBy: 'Admin User'
      }
    ]
  }

  const statusConfig = {
    pending: { color: 'bg-yellow-100 text-yellow-800', icon: Clock },
    'in-progress': { color: 'bg-blue-100 text-blue-800', icon: AlertCircle },
    resolved: { color: 'bg-green-100 text-green-800', icon: CheckCircle }
  }

  const StatusIcon = statusConfig[issue.status]?.icon || AlertCircle

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/issues"
          className="inline-flex items-center text-sm text-nep-600 hover:text-nep-500 mb-6"
        >
          ← Back to Issues
        </Link>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Issue Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{issue.title}</h1>
                <div className="flex items-center space-x-4 mt-2">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      statusConfig[issue.status]?.color || 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <StatusIcon className="w-4 h-4 mr-1" />
                    {issue.status}
                  </span>
                  <span className="text-sm text-gray-500 capitalize">
                    {issue.urgency} priority
                  </span>
                </div>
              </div>
              {(user?.role === 'admin' || user?.role === 'super-admin') && (
                <button className="px-4 py-2 text-sm font-medium text-white bg-nep-600 rounded-lg hover:bg-nep-700">
                  Update Status
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                {issue.location}
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {new Date(issue.createdAt).toLocaleDateString()}
              </div>
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                Reported by {issue.user.name}
              </div>
            </div>
          </div>

          {/* Issue Content */}
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Description */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">Description</h2>
                  <p className="text-gray-700 leading-relaxed">{issue.description}</p>
                </div>

                {/* Image */}
                {issue.image && (
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-3">Photo</h2>
                    <img
                      src={issue.image}
                      alt={issue.title}
                      className="w-full h-auto rounded-lg shadow-sm"
                    />
                  </div>
                )}

                {/* Updates Timeline */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Updates</h2>
                  <div className="space-y-4">
                    {issue.updates.map((update, index) => (
                      <div key={index} className="flex space-x-4">
                        <div className="flex flex-col items-center">
                          <div className="w-3 h-3 bg-nep-600 rounded-full" />
                          {index < issue.updates.length - 1 && (
                            <div className="w-0.5 h-full bg-gray-300 mt-1" />
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium text-gray-900">{update.updatedBy}</span>
                            <span className="text-sm text-gray-500">
                              {new Date(update.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-gray-700">{update.note}</p>
                          <span
                            className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
                              statusConfig[update.status]?.color || 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {update.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Category */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-2">Category</h3>
                  <p className="text-gray-700">{issue.category}</p>
                </div>

                {/* Urgency */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-2">Urgency</h3>
                  <p className="text-gray-700 capitalize">{issue.urgency}</p>
                </div>

                {/* Reporter Info */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-2">Reported By</h3>
                  <p className="text-gray-700">{issue.user.name}</p>
                  <p className="text-sm text-gray-500">{issue.user.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IssueDetails