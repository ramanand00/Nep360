import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './store/AuthContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import LoadingSpinner from './components/ui/LoadingSpinner'
import AnimatedBackground from './components/AnimatedBackground'

// Lazy load pages
const LandingPage = React.lazy(() => import('./pages/LandingPage'))
const Login = React.lazy(() => import('./pages/Login'))
const Register = React.lazy(() => import('./pages/Register'))
const Dashboard = React.lazy(() => import('./pages/Dashboard'))
const IssueReport = React.lazy(() => import('./pages/IssueReport'))
const IssueListing = React.lazy(() => import('./pages/IssueListing'))
const IssueDetails = React.lazy(() => import('./pages/IssueDetails'))
const Heatmap = React.lazy(() => import('./pages/Heatmap'))
const BudgetTracker = React.lazy(() => import('./pages/BudgetTracker'))
const Analytics = React.lazy(() => import('./pages/Analytics'))
const AdminPanel = React.lazy(() => import('./pages/AdminPanel'))
const UserProfile = React.lazy(() => import('./pages/UserProfile'))
const OpenData = React.lazy(() => import('./pages/OpenData'))
const Settings = React.lazy(() => import('./pages/Settings'))
const Services = React.lazy(() => import('./pages/Services'))

function App() {
  return (
    <Router>
      <AuthProvider>
        <AnimatedBackground />
        <div className="min-h-screen bg-transparent flex flex-col relative z-0">
          <Navbar />
          <main className="flex-1">
            <React.Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/report-issue" element={<IssueReport />} />
                <Route path="/issues" element={<IssueListing />} />
                <Route path="/issues/:id" element={<IssueDetails />} />
                <Route path="/heatmap" element={<Heatmap />} />
                <Route path="/budget" element={<BudgetTracker />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/profile" element={<UserProfile />} />
                <Route path="/open-data" element={<OpenData />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/services" element={<Services />} />
              </Routes>
            </React.Suspense>
          </main>
          <Footer />
          <Toaster position="top-right" />
        </div>
      </AuthProvider>
    </Router>
  )
}

export default App