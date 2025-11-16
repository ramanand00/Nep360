import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../store/AuthContext'
import { 
  MapPin, 
  TrendingUp, 
  Shield, 
  Users, 
  BarChart3,
  DollarSign
} from 'lucide-react'

const LandingPage = () => {
  const { user } = useAuth()

  const features = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Issue Reporting',
      description: 'Report civic issues with photos and location data for quick resolution.'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Real-time Tracking',
      description: 'Track the status of reported issues and government responses in real-time.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Transparency',
      description: 'Promote government accountability through open data and public oversight.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Community Engagement',
      description: 'Join a community of active citizens working towards better governance.'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Data Analytics',
      description: 'Access comprehensive analytics and insights on civic issues and budgets.'
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'Budget Tracking',
      description: 'Monitor public spending and project implementation in your area.'
    }
  ]

  const stats = [
    { number: '10,000+', label: 'Issues Reported' },
    { number: '75%', label: 'Resolution Rate' },
    { number: '50+', label: 'Municipalities' },
    { number: '25,000+', label: 'Active Users' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-nep-600 to-nep-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Building a Transparent
              <span className="block text-nep-200">Nepal Together</span>
            </h1>
            <p className="text-xl md:text-2xl text-nep-100 mb-8 max-w-3xl mx-auto">
              Nep360 is a citizen-government partnership platform promoting transparency, 
              accountability, and efficient public service delivery across Nepal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {user ? (
                <Link
                  to="/dashboard"
                  className="bg-white text-nep-600 px-8 py-3 rounded-lg font-semibold hover:bg-nep-50 transition-colors"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="bg-white text-nep-600 px-8 py-3 rounded-lg font-semibold hover:bg-nep-50 transition-colors"
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/login"
                    className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-nep-600 transition-colors"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-nep-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features for Civic Engagement
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover how Nep360 empowers citizens and promotes government transparency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="text-nep-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-nep-700 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-nep-100 mb-8">
            Join thousands of Nepali citizens in building a more transparent and accountable government.
          </p>
          {!user && (
            <Link
              to="/register"
              className="bg-white text-nep-600 px-8 py-3 rounded-lg font-semibold hover:bg-nep-50 transition-colors inline-block"
            >
              Create Your Account
            </Link>
          )}
        </div>
      </section>
    </div>
  )
}

export default LandingPage