import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Ask from './pages/Ask'
import ReportCreation from './pages/ReportCreation'
import ReportViewer from './pages/ReportViewer'
import ContentManagement from './pages/ContentManagement'
import AudienceHub from './pages/AudienceHub'
import DataPlatform from './pages/DataPlatform'
import DashboardCreation from './pages/DashboardCreation'

function AppContent() {
  const [currentView, setCurrentView] = useState<'home' | 'ask' | 'analytics' | 'audience' | 'data'>('home')
  const navigate = useNavigate()

  const handleViewChange = (view: 'home' | 'ask' | 'analytics' | 'audience' | 'data') => {
    setCurrentView(view)
    if (view === 'home') {
      navigate('/')
    } else if (view === 'ask') {
      navigate('/ask')
    } else if (view === 'analytics') {
      navigate('/analytics')
    } else if (view === 'audience') {
      navigate('/audience')
    } else if (view === 'data') {
      navigate('/data')
    }
  }

  const handleCreateReport = () => {
    navigate('/create-report')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Layout currentView={currentView} setCurrentView={handleViewChange} onCreateReport={handleCreateReport}>
             <Routes>
               <Route path="/" element={<Home />} />
               <Route path="/ask" element={<Ask />} />
               <Route path="/create-report" element={<ReportCreation />} />
               <Route path="/create-dashboard" element={<DashboardCreation />} />
               <Route path="/report/:reportId" element={<ReportViewer />} />
               <Route path="/analytics" element={<ContentManagement />} />
               <Route path="/audience" element={<AudienceHub />} />
               <Route path="/data" element={<DataPlatform />} />
             </Routes>
      </Layout>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
