import React from 'react'

const OpenData = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Open Data Portal</h1>
          <p className="text-gray-600 mt-2">
            Access public data and analytics for transparency
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Open Data</h3>
            <p className="text-gray-600">
              Public datasets, reports, and transparency information
            </p>
            <p className="text-sm text-gray-400 mt-1">
              This section will provide downloadable datasets and public reports
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OpenData