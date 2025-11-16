import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'

const Footer = () => {
  return (
    <footer className="bg-transparent backdrop-blur-xl border-t border-white/20">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <img src={logo} alt="Nep360 Logo" className="h-10 w-10 object-contain" />
              <span className="font-bold text-xl text-white">Nep360</span>
            </div>
            <p className="text-white text-sm">
              Promoting transparency and accountability in Nepal through citizen engagement and open data.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/issues" className="text-white hover:text-gray-100 transition-colors">Report Issue</Link></li>
              <li><Link to="/heatmap" className="text-white hover:text-gray-100 transition-colors">Heatmap</Link></li>
              <li><Link to="/budget" className="text-white hover:text-gray-100 transition-colors">Budget Tracker</Link></li>
              <li><Link to="/open-data" className="text-white hover:text-gray-100 transition-colors">Open Data</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-white">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-white hover:text-gray-100 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-white hover:text-gray-100 transition-colors">Community Guidelines</a></li>
              <li><a href="#" className="text-white hover:text-gray-100 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-white hover:text-gray-100 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-white">Contact</h3>
            <ul className="space-y-2 text-white">
              <li>Email: info@nep360.gov.np</li>
              <li>Phone: +977-1-XXXXXXX</li>
              <li>Kathmandu, Nepal</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/20 text-center">
          <p className="text-white text-sm">
            &copy; {new Date().getFullYear()} Nep360 Transparency Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer