import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, BarChart3, FileText, TrendingUp } from 'lucide-react'
import Button from '../components/Button'

const Home: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome to Dreamdata</h1>
          <p className="text-lg text-gray-600">Create, analyze, and share powerful reports</p>
        </div>
        
        {/* Quick Actions */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Button 
              onClick={() => navigate('/create-report')}
              variant="ghost"
              className="card p-6 text-left hover:shadow-lg transition-all duration-300 cursor-pointer group border-0 bg-white hover:bg-gray-50 h-auto w-full justify-start"
            >
              <div className="flex flex-col w-full">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center group-hover:bg-primary-200 transition-all duration-300">
                    <Plus className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Create Report</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Build custom analytics reports with interactive charts and data tables</p>
              </div>
            </Button>
            
            <Button 
              onClick={() => navigate('/analytics')}
              variant="ghost"
              className="card p-6 text-left hover:shadow-lg transition-all duration-300 cursor-pointer group border-0 bg-white hover:bg-gray-50 h-auto w-full justify-start"
            >
              <div className="flex flex-col w-full">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-all duration-300">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">View Analytics</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Browse and manage your existing reports and dashboards</p>
              </div>
            </Button>
            
            <div className="card p-6 border-0 bg-white">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Data Insights</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">Discover patterns and insights in your data</p>
            </div>
            
            <div className="card p-6 border-0 bg-white">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Performance</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">Track key metrics and performance indicators</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card p-6 border-0 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Reports</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="text-sm font-medium text-gray-700">Audience Analysis Report</span>
                <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full">2 hours ago</span>
              </div>
              <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="text-sm font-medium text-gray-700">Conversion Funnel</span>
                <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full">1 day ago</span>
              </div>
              <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="text-sm font-medium text-gray-700">Monthly Performance</span>
                <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full">3 days ago</span>
              </div>
            </div>
          </div>
          
          <div className="card p-6 border-0 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-primary-50 rounded-xl">
                <div className="text-3xl font-bold text-primary-600 mb-1">12</div>
                <div className="text-sm text-gray-600">Active Reports</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-3xl font-bold text-green-600 mb-1">1.2K</div>
                <div className="text-sm text-gray-600">Total Views</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-3xl font-bold text-blue-600 mb-1">8</div>
                <div className="text-sm text-gray-600">Dashboards</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="text-3xl font-bold text-purple-600 mb-1">24</div>
                <div className="text-sm text-gray-600">Charts</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
