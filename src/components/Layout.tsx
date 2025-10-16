import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Grid, 
  Bell, 
  HelpCircle, 
  User, 
  Home, 
  Clock, 
  MessageCircle, 
  Network, 
  Database, 
  Search,
  ChevronDown,
  X,
  Plus,
  BarChart3,
  RefreshCw,
  Activity,
  Users
} from 'lucide-react'
import Button from './Button'

interface LayoutProps {
  children: React.ReactNode
  currentView: 'home' | 'ask' | 'analytics' | 'audience' | 'data'
  setCurrentView: (view: 'home' | 'ask' | 'analytics' | 'audience' | 'data') => void
  onCreateReport: () => void
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, setCurrentView, onCreateReport }) => {
  const navigate = useNavigate()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [showRecentDropdown, setShowRecentDropdown] = useState(false)
  const [showCreateDropdown, setShowCreateDropdown] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const createDropdownRef = useRef<HTMLDivElement>(null)

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed)
  }

  const handleCreateOption = (option: string) => {
    setShowCreateDropdown(false)
    if (option === 'report') {
      onCreateReport()
    } else if (option === 'dashboard') {
      navigate('/create-dashboard')
    } else if (option === 'sync') {
      // Navigate to sync creation page
      navigate('/create-sync')
    } else if (option === 'signal') {
      // Navigate to signal creation page
      navigate('/create-signal')
    } else if (option === 'audience') {
      // Navigate to audience creation page
      navigate('/create-audience')
    }
  }

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowRecentDropdown(false)
      }
      if (createDropdownRef.current && !createDropdownRef.current.contains(event.target as Node)) {
        setShowCreateDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile Overlay */}
      {!sidebarCollapsed && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

          {/* Desktop Sidebar */}
          <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-gray-900 flex flex-col transition-all duration-300 ease-in-out hidden lg:flex`}>

            {/* Navigation Menu */}
            <div className="flex-1 py-4">
              <nav className="space-y-1 px-3">
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${sidebarCollapsed ? 'px-3' : 'px-4'} h-11 rounded-lg transition-all duration-200 ${
                    currentView === 'home' 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md'
                  }`}
                  onClick={() => setCurrentView('home')}
                  title={sidebarCollapsed ? 'Home' : ''}
                >
                  <div className="flex items-center space-x-3 w-full">
                    <Home className={`w-5 h-5 flex-shrink-0 ${currentView === 'home' ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                    {!sidebarCollapsed && <span className="font-medium truncate text-sm">Home</span>}
                  </div>
                </Button>

                <Button
                  variant="ghost"
                  className={`w-full justify-start ${sidebarCollapsed ? 'px-3' : 'px-4'} h-11 rounded-lg transition-all duration-200 ${
                    currentView === 'ask' 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md'
                  }`}
                  onClick={() => setCurrentView('ask')}
                  title={sidebarCollapsed ? 'Ask' : ''}
                >
                  <div className="flex items-center space-x-3 w-full">
                    <Clock className={`w-5 h-5 flex-shrink-0 ${currentView === 'ask' ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                    {!sidebarCollapsed && <span className="font-medium truncate text-sm">Ask</span>}
                  </div>
                </Button>

                <Button
                  variant="ghost"
                  className={`w-full justify-start ${sidebarCollapsed ? 'px-3' : 'px-4'} h-11 rounded-lg transition-all duration-200 ${
                    currentView === 'analytics' 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md'
                  }`}
                  onClick={() => setCurrentView('analytics')}
                  title={sidebarCollapsed ? 'Analytics' : ''}
                >
                  <div className="flex items-center space-x-3 w-full">
                    <MessageCircle className={`w-5 h-5 flex-shrink-0 ${currentView === 'analytics' ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                    {!sidebarCollapsed && <span className="font-medium truncate text-sm">Analytics</span>}
                  </div>
                </Button>

                <Button
                  variant="ghost"
                  className={`w-full justify-start ${sidebarCollapsed ? 'px-3' : 'px-4'} h-11 rounded-lg transition-all duration-200 ${
                    currentView === 'audience' 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md'
                  }`}
                  onClick={() => setCurrentView('audience')}
                  title={sidebarCollapsed ? 'Audience Hub' : ''}
                >
                  <div className="flex items-center space-x-3 w-full">
                    <Network className={`w-5 h-5 flex-shrink-0 ${currentView === 'audience' ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                    {!sidebarCollapsed && <span className="font-medium truncate text-sm">Audience Hub</span>}
                  </div>
                </Button>

                <Button
                  variant="ghost"
                  className={`w-full justify-start ${sidebarCollapsed ? 'px-3' : 'px-4'} h-11 rounded-lg transition-all duration-200 ${
                    currentView === 'data' 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md'
                  }`}
                  onClick={() => setCurrentView('data')}
                  title={sidebarCollapsed ? 'Data Platform' : ''}
                >
                  <div className="flex items-center space-x-3 w-full">
                    <Database className={`w-5 h-5 flex-shrink-0 ${currentView === 'data' ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                    {!sidebarCollapsed && <span className="font-medium truncate text-sm">Data Platform</span>}
                  </div>
                </Button>
              </nav>
            </div>
          </div>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 flex flex-col transition-transform duration-300 ease-in-out lg:hidden ${sidebarCollapsed ? '-translate-x-full' : 'translate-x-0'}`}>
        {/* Close Button */}
        <div className="p-4 border-b border-gray-700">
          <div className="flex justify-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSidebar}
              className="p-2 text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 py-4">
          <nav className="space-y-1 px-3">
            <Button
              variant="ghost"
              className={`w-full justify-start px-4 h-11 rounded-lg transition-all duration-200 ${
                currentView === 'home' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md'
              }`}
              onClick={() => {
                setCurrentView('home')
                setSidebarCollapsed(true)
              }}
            >
              <div className="flex items-center space-x-3">
                <Home className={`w-5 h-5 flex-shrink-0 ${currentView === 'home' ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                <span className="font-medium text-sm">Home</span>
              </div>
            </Button>

            <Button
              variant="ghost"
              className={`w-full justify-start px-4 h-11 rounded-lg transition-all duration-200 ${
                currentView === 'ask' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md'
              }`}
              onClick={() => {
                setCurrentView('ask')
                setSidebarCollapsed(true)
              }}
            >
              <div className="flex items-center space-x-3">
                <Clock className={`w-5 h-5 flex-shrink-0 ${currentView === 'ask' ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                <span className="font-medium text-sm">Ask</span>
              </div>
            </Button>

            <Button
              variant="ghost"
              className={`w-full justify-start px-4 h-11 rounded-lg transition-all duration-200 ${
                currentView === 'analytics' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md'
              }`}
              onClick={() => {
                setCurrentView('analytics')
                setSidebarCollapsed(true)
              }}
            >
              <div className="flex items-center space-x-3">
                <MessageCircle className={`w-5 h-5 flex-shrink-0 ${currentView === 'analytics' ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                <span className="font-medium text-sm">Analytics</span>
              </div>
            </Button>

            <Button
              variant="ghost"
              className={`w-full justify-start px-4 h-11 rounded-lg transition-all duration-200 ${
                currentView === 'audience' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md'
              }`}
              onClick={() => {
                setCurrentView('audience')
                setSidebarCollapsed(true)
              }}
            >
              <div className="flex items-center space-x-3">
                <Network className={`w-5 h-5 flex-shrink-0 ${currentView === 'audience' ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                <span className="font-medium text-sm">Audience Hub</span>
              </div>
            </Button>

            <Button
              variant="ghost"
              className={`w-full justify-start px-4 h-11 rounded-lg transition-all duration-200 ${
                currentView === 'data' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md'
              }`}
              onClick={() => {
                setCurrentView('data')
                setSidebarCollapsed(true)
              }}
            >
              <div className="flex items-center space-x-3">
                <Database className={`w-5 h-5 flex-shrink-0 ${currentView === 'data' ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                <span className="font-medium text-sm">Data Platform</span>
              </div>
            </Button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              {/* App Launcher */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleSidebar}
                className="p-2"
              >
                <Grid className="w-5 h-5 text-gray-600" />
              </Button>
              
              {/* Logo */}
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <span className="text-xl font-semibold text-gray-900">Dreamdata</span>
              </div>
              
                  {/* Create Button */}
                  <div className="relative" ref={createDropdownRef}>
                    <Button
                      onClick={() => setShowCreateDropdown(!showCreateDropdown)}
                      className="flex items-center space-x-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Create</span>
                      <ChevronDown className="w-4 h-4" />
                    </Button>

                    {/* Create Dropdown Menu */}
                    {showCreateDropdown && (
                      <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-xl z-50">
                        <div className="p-2">
                          <div
                            className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-all duration-200"
                            onClick={() => handleCreateOption('report')}
                          >
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <BarChart3 className="w-4 h-4 text-blue-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900">Report</p>
                              <p className="text-xs text-gray-500">Create a new analytics report</p>
                            </div>
                          </div>
                          <div
                            className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-all duration-200"
                            onClick={() => handleCreateOption('dashboard')}
                          >
                            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                              <Grid className="w-4 h-4 text-green-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900">Dashboard</p>
                              <p className="text-xs text-gray-500">Build a custom dashboard</p>
                            </div>
                          </div>
                          <div
                            className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-all duration-200"
                            onClick={() => handleCreateOption('sync')}
                          >
                            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                              <RefreshCw className="w-4 h-4 text-purple-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900">Sync</p>
                              <p className="text-xs text-gray-500">Set up data synchronization</p>
                            </div>
                          </div>
                          <div
                            className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-all duration-200"
                            onClick={() => handleCreateOption('signal')}
                          >
                            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                              <Activity className="w-4 h-4 text-orange-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900">Signal</p>
                              <p className="text-xs text-gray-500">Configure data signals</p>
                            </div>
                          </div>
                          <div
                            className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-all duration-200"
                            onClick={() => handleCreateOption('audience')}
                          >
                            <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center">
                              <Users className="w-4 h-4 text-pink-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900">Audience</p>
                              <p className="text-xs text-gray-500">Create audience segments</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
              
              {/* Recent Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <Button
                  variant="ghost"
                  onClick={() => setShowRecentDropdown(!showRecentDropdown)}
                  className="flex items-center space-x-1"
                >
                  <span className="font-medium">Recent</span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
                
                {/* Recent Dropdown Menu */}
                {showRecentDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-white border border-gray-100 rounded-xl shadow-xl z-50">
                    <div className="p-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-4">Recent Reports</h3>
                      <div className="space-y-1">
                        <div 
                          className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-all duration-200"
                          onClick={() => {
                            setCurrentView('analytics')
                            setShowRecentDropdown(false)
                          }}
                        >
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <MessageCircle className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">Audience Analysis Report</p>
                            <p className="text-xs text-gray-500">Modified 2 hours ago</p>
                          </div>
                        </div>
                        <div 
                          className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-all duration-200"
                          onClick={() => {
                            setCurrentView('analytics')
                            setShowRecentDropdown(false)
                          }}
                        >
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <MessageCircle className="w-4 h-4 text-green-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">Conversion Funnel</p>
                            <p className="text-xs text-gray-500">Modified 1 day ago</p>
                          </div>
                        </div>
                        <div 
                          className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-all duration-200"
                          onClick={() => {
                            setCurrentView('analytics')
                            setShowRecentDropdown(false)
                          }}
                        >
                          <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                            <MessageCircle className="w-4 h-4 text-purple-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">Monthly Performance</p>
                            <p className="text-xs text-gray-500">Modified 3 days ago</p>
                          </div>
                        </div>
                        <div className="border-t border-gray-100 pt-3 mt-3">
                          <button 
                            onClick={() => {
                              setCurrentView('analytics')
                              setShowRecentDropdown(false)
                            }}
                            className="w-full text-left text-sm text-blue-600 hover:text-blue-700 font-medium px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200"
                          >
                            View all reports →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Ask Dreamdata anything..."
                  className="pl-10 pr-4 py-2 w-80 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all duration-200"
                />
              </div>
              
              {/* Icons */}
              <Button variant="ghost" size="sm" className="p-2">
                <Bell className="w-5 h-5 text-gray-500" />
              </Button>
              
              <Button variant="ghost" size="sm" className="p-2">
                <HelpCircle className="w-5 h-5 text-gray-500" />
              </Button>
              
              {/* Profile */}
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-all duration-200 cursor-pointer">
                <User className="w-5 h-5 text-gray-600" />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
