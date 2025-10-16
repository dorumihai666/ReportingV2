import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus, BarChart3, Grid, PieChart, TrendingUp, X, Save } from 'lucide-react'
import Button from '../components/Button'
import { useReports } from '../hooks/useReports'

interface DashboardComponent {
  id: string
  type: 'report' | 'chart' | 'metric'
  title: string
  reportId?: string
  position: { x: number; y: number; width: number; height: number }
}

const DashboardCreation: React.FC = () => {
  const navigate = useNavigate()
  const { reports } = useReports()
  const [dashboardName, setDashboardName] = useState('Untitled Dashboard')
  const [dashboardDescription, setDashboardDescription] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [components, setComponents] = useState<DashboardComponent[]>([])
  const [showAddComponent, setShowAddComponent] = useState(false)

  const handleAddReport = (reportId: string) => {
    const report = reports.find(r => r.id === reportId)
    if (report) {
      const newComponent: DashboardComponent = {
        id: `component-${Date.now()}`,
        type: 'report',
        title: report.title,
        reportId: report.id,
        position: { x: 0, y: components.length * 200, width: 400, height: 300 }
      }
      setComponents([...components, newComponent])
      setShowAddComponent(false)
    }
  }

  const handleAddChart = () => {
    const newComponent: DashboardComponent = {
      id: `component-${Date.now()}`,
      type: 'chart',
      title: 'New Chart',
      position: { x: 0, y: components.length * 200, width: 400, height: 300 }
    }
    setComponents([...components, newComponent])
    setShowAddComponent(false)
  }

  const handleAddMetric = () => {
    const newComponent: DashboardComponent = {
      id: `component-${Date.now()}`,
      type: 'metric',
      title: 'New Metric',
      position: { x: 0, y: components.length * 200, width: 200, height: 150 }
    }
    setComponents([...components, newComponent])
    setShowAddComponent(false)
  }

  const removeComponent = (id: string) => {
    setComponents(components.filter(c => c.id !== id))
  }

  const getComponentIcon = (type: string) => {
    switch (type) {
      case 'report':
        return <BarChart3 className="w-4 h-4" />
      case 'chart':
        return <PieChart className="w-4 h-4" />
      case 'metric':
        return <TrendingUp className="w-4 h-4" />
      default:
        return <Grid className="w-4 h-4" />
    }
  }

  return (
    <div className="flex h-full">
      {/* Left Panel - Component Library */}
      <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Dashboard Builder</h2>
          
          {/* Dashboard Info */}
          <div className="mb-6">
            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={dashboardName}
                  onChange={(e) => setDashboardName(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-lg font-semibold"
                  autoFocus
                />
                <textarea
                  value={dashboardDescription}
                  onChange={(e) => setDashboardDescription(e.target.value)}
                  placeholder="Dashboard description..."
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                  rows={2}
                />
                <div className="flex space-x-2">
                  <Button size="sm" onClick={() => setIsEditing(false)}>
                    Save
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div onClick={() => setIsEditing(true)} className="cursor-pointer group">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                  {dashboardName}
                </h3>
                <p className="text-sm text-gray-600 group-hover:text-blue-500">
                  {dashboardDescription || 'Click to add description...'}
                </p>
              </div>
            )}
          </div>

          {/* Add Components */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Add Components</h3>
            <div className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => setShowAddComponent(!showAddComponent)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Component
              </Button>
              
              {showAddComponent && (
                <div className="mt-2 p-3 bg-gray-50 rounded-lg space-y-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start"
                    onClick={handleAddChart}
                  >
                    <PieChart className="w-4 h-4 mr-2" />
                    Add Chart
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start"
                    onClick={handleAddMetric}
                  >
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Add Metric
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Saved Reports */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Saved Reports</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleAddReport(report.id)}
                >
                  <div className="flex items-center space-x-3">
                    <BarChart3 className="w-4 h-4 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{report.title}</p>
                      <p className="text-xs text-gray-500">{report.type}</p>
                    </div>
                  </div>
                  <Plus className="w-4 h-4 text-gray-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Dashboard Canvas */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/analytics')}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Analytics</span>
              </Button>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Save className="w-4 h-4 mr-2" />
                Save Dashboard
              </Button>
            </div>
          </div>
        </div>

        {/* Dashboard Canvas */}
        <div className="bg-gray-50 rounded-lg p-6 min-h-[600px]">
          {components.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-96 text-gray-500">
              <Grid className="w-12 h-12 mb-4 text-gray-300" />
              <h3 className="text-lg font-medium mb-2">Your dashboard is empty</h3>
              <p className="text-sm">Add components from the left panel to build your dashboard</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {components.map((component) => (
                <div
                  key={component.id}
                  className="bg-white rounded-lg border border-gray-200 p-4 relative group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      {getComponentIcon(component.type)}
                      <span className="text-sm font-medium text-gray-900">{component.title}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeComponent(component.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="h-32 bg-gray-100 rounded flex items-center justify-center">
                    {component.type === 'report' ? (
                      <div className="text-center">
                        <BarChart3 className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">Report Preview</p>
                      </div>
                    ) : component.type === 'chart' ? (
                      <div className="text-center">
                        <PieChart className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">Chart Preview</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <TrendingUp className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">Metric Preview</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DashboardCreation
