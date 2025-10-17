import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronDown, Share, Save, X, Plus, Edit3, ArrowLeft, MessageCircle, Settings, BarChart3, PieChart, TrendingUp, Filter } from 'lucide-react'
import MetricCard from '../components/MetricCard'
import LineChart from '../components/LineChart'
import DataTable from '../components/DataTable'
import { useReports } from '../hooks/useReports'
import Button from '../components/Button'

const ReportViewer: React.FC = () => {
  const navigate = useNavigate()
  const { reportId } = useParams()
  const { getReport, updateReport } = useReports()
  const [isEditing, setIsEditing] = useState(false)
  const [reportName, setReportName] = useState('Audience Analysis Report')
  const [reportDescription, setReportDescription] = useState('Comprehensive analysis of audience engagement and behavior patterns')
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([
    'Avg. Event Count',
    'Avg. Channels Count', 
    'Avg. Sessions Count',
    '%Audience Engaged'
  ])
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [showSaveMessage, setShowSaveMessage] = useState(false)
  
  // Collapsible sections state
  // const [expandedSections, setExpandedSections] = useState({
  //   paths: true,
  //   measuredAs: true,
  //   groupBy: false,
  //   exclude: false,
  //   onlyShow: false,
  //   segmentBy: false
  // })
  
  // Toggle states for pill buttons
  // const [pathType, setPathType] = useState<'event' | 'property'>('event')
  // const [measuredAs, setMeasuredAs] = useState<'uniques' | 'totals'>('uniques')
  
  // Configure panel states
  const [activeTab, setActiveTab] = useState<'prompt' | 'configure'>('configure')
  const [reportType, setReportType] = useState<'timeSeries' | 'comparison' | 'breakdown' | 'funnel'>('comparison')
  const [filtersExpanded, setFiltersExpanded] = useState(true)
  const [metrics, setMetrics] = useState({
    sessions: true,
    conversions: true,
    revenue: false,
    roi: false,
    pageViews: false,
    bounceRate: false,
    avgSessionDuration: false,
    newUsers: false,
    returningUsers: false,
    conversionRate: false,
    costPerClick: false,
    clickThroughRate: false
  })
  const [dimension, setDimension] = useState('Channel')
  const [timeRange, setTimeRange] = useState('Last 30 days')
  const [chartType, setChartType] = useState('Line')
  
  // const toggleSection = (section: keyof typeof expandedSections) => {
  //   setExpandedSections(prev => ({
  //     ...prev,
  //     [section]: !prev[section]
  //   }))
  // }
  
  const toggleMetric = (metric: keyof typeof metrics) => {
    setMetrics(prev => ({
      ...prev,
      [metric]: !prev[metric]
    }))
  }

  useEffect(() => {
    if (reportId) {
      const report = getReport(reportId)
      if (report) {
        setReportName(report.title)
        setReportDescription(report.description)
        setSelectedMetrics(report.metrics)
      }
    }
  }, [reportId, getReport])

  // Keyboard shortcut for saving
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        if (hasUnsavedChanges || isEditing) {
          handleSave()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [hasUnsavedChanges, isEditing])

  // Warn before leaving with unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault()
        e.returnValue = 'You have unsaved changes. Are you sure you want to leave?'
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [hasUnsavedChanges])

  // const removeMetric = (metric: string) => {
  //   setSelectedMetrics(prev => prev.filter(m => m !== metric))
  //   setHasUnsavedChanges(true)
  // }

  // const addMetric = () => {
  //   // This would open a modal or dropdown to select new metrics
  //   console.log('Add metric clicked')
  // }

  const handleNameChange = (value: string) => {
    setReportName(value)
    setHasUnsavedChanges(true)
  }

  const handleDescriptionChange = (value: string) => {
    setReportDescription(value)
    setHasUnsavedChanges(true)
  }

  const handleSave = () => {
    if (reportId) {
      updateReport(reportId, {
        title: reportName,
        description: reportDescription,
        metrics: selectedMetrics,
        chartData: chartData,
        tableData: tableData
      })
      setIsEditing(false)
      setHasUnsavedChanges(false)
      setShowSaveMessage(true)
      setTimeout(() => setShowSaveMessage(false), 3000)
    }
  }

  const handleRename = () => {
    setIsEditing(true)
  }

  const metricsData = [
    { title: 'Total Companies in Audience', value: '420', info: true },
    { title: '% Audience Engaged', value: '42%', info: true },
    { title: '# Engaged Companies', value: '42', info: true },
    { title: 'Avg. Event Count', value: '42', info: true },
    { title: 'Avg. Sessions Count', value: '42', info: true },
    { title: 'Avg. Channels Count', value: '42', info: true }
  ]

  const chartData = [
    { month: 'Jan', us: 45, uk: 35, dk: 25, fr: 30, de: 40 },
    { month: 'Feb', us: 50, uk: 40, dk: 30, fr: 35, de: 45 },
    { month: 'Mar', us: 55, uk: 45, dk: 35, fr: 40, de: 50 },
    { month: 'Apr', us: 60, uk: 50, dk: 40, fr: 45, de: 55 },
    { month: 'May', us: 65, uk: 55, dk: 45, fr: 50, de: 60 },
    { month: 'Jun', us: 70, uk: 60, dk: 50, fr: 55, de: 65 },
    { month: 'Jul', us: 75, uk: 65, dk: 55, fr: 60, de: 70 },
    { month: 'Aug', us: 70, uk: 60, dk: 50, fr: 55, de: 65 },
    { month: 'Sep', us: 65, uk: 55, dk: 45, fr: 50, de: 60 },
    { month: 'Oct', us: 60, uk: 50, dk: 40, fr: 45, de: 55 },
    { month: 'Nov', us: 55, uk: 45, dk: 35, fr: 40, de: 50 },
    { month: 'Dec', us: 50, uk: 40, dk: 30, fr: 35, de: 45 }
  ]

  const tableData = [
    { country: 'United States', eventCount: 12.3, sessionCount: 3.4, activeContacts: 4.2, channels: 2.5, campaigns: 3.5, impressions: 2412, engagedCompanies: 250, audienceEngaged: 50 },
    { country: 'United Kingdom', eventCount: 12.3, sessionCount: 3.4, activeContacts: 4.2, channels: 2.5, campaigns: 3.5, impressions: 2412, engagedCompanies: 250, audienceEngaged: 50 },
    { country: 'Denmark', eventCount: 12.3, sessionCount: 3.4, activeContacts: 4.2, channels: 2.5, campaigns: 3.5, impressions: 2412, engagedCompanies: 250, audienceEngaged: 50 },
    { country: 'France', eventCount: 12.3, sessionCount: 3.4, activeContacts: 4.2, channels: 2.5, campaigns: 3.5, impressions: 2412, engagedCompanies: 250, audienceEngaged: 50 },
    { country: 'Germany', eventCount: 12.3, sessionCount: 3.4, activeContacts: 4.2, channels: 2.5, campaigns: 3.5, impressions: 2412, engagedCompanies: 250, audienceEngaged: 50 },
    { country: 'xyz', eventCount: 12.3, sessionCount: 3.4, activeContacts: 4.2, channels: 2.5, campaigns: 3.5, impressions: 2412, engagedCompanies: 250, audienceEngaged: 50 }
  ]

  return (
    <div className="flex h-full">
      {/* Save Success Message */}
      {showSaveMessage && (
        <div className="absolute top-4 right-4 z-10 bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-lg shadow-lg">
          ✓ Report saved successfully!
        </div>
      )}

      {/* Left Panel - Configure Panel */}
      <div className="w-96 bg-white border-r border-gray-200 overflow-y-auto">
        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('prompt')}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 text-sm font-medium transition-colors ${
              activeTab === 'prompt'
                ? 'bg-white text-gray-900 border-b-2 border-gray-900'
                : 'bg-gray-50 text-gray-600 hover:text-gray-900'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            <span>Prompt</span>
          </button>
          <button
            onClick={() => setActiveTab('configure')}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 text-sm font-medium transition-colors ${
              activeTab === 'configure'
                ? 'bg-white text-gray-900 border-b-2 border-gray-900'
                : 'bg-gray-50 text-gray-600 hover:text-gray-900'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Configure</span>
          </button>
        </div>

        {/* Configure Panel Content */}
        {activeTab === 'configure' && (
          <div className="p-6 space-y-6">
            {/* Report Type */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Report Type</h3>
              <div className="grid grid-cols-4 gap-1">
                <button
                  onClick={() => setReportType('timeSeries')}
                  className={`p-2 rounded-lg border text-center transition-colors min-h-[50px] flex flex-col items-center justify-center ${
                    reportType === 'timeSeries'
                      ? 'border-blue-200 bg-blue-50'
                      : 'border-gray-200 bg-white hover:bg-gray-50'
                  }`}
                >
                  <TrendingUp className={`w-4 h-4 mb-1 ${reportType === 'timeSeries' ? 'text-blue-600' : 'text-gray-400'}`} />
                  <div className="text-xs font-medium text-gray-900 leading-tight">Time Series</div>
                </button>
                <button
                  onClick={() => setReportType('comparison')}
                  className={`p-2 rounded-lg border text-center transition-colors min-h-[50px] flex flex-col items-center justify-center ${
                    reportType === 'comparison'
                      ? 'border-blue-200 bg-blue-50'
                      : 'border-gray-200 bg-white hover:bg-gray-50'
                  }`}
                >
                  <BarChart3 className={`w-4 h-4 mb-1 ${reportType === 'comparison' ? 'text-blue-600' : 'text-gray-400'}`} />
                  <div className="text-xs font-medium text-gray-900 leading-tight">Comparison</div>
                </button>
                <button
                  onClick={() => setReportType('breakdown')}
                  className={`p-2 rounded-lg border text-center transition-colors min-h-[50px] flex flex-col items-center justify-center ${
                    reportType === 'breakdown'
                      ? 'border-blue-200 bg-blue-50'
                      : 'border-gray-200 bg-white hover:bg-gray-50'
                  }`}
                >
                  <PieChart className={`w-4 h-4 mb-1 ${reportType === 'breakdown' ? 'text-blue-600' : 'text-gray-400'}`} />
                  <div className="text-xs font-medium text-gray-900 leading-tight">Breakdown</div>
                </button>
                <button
                  onClick={() => setReportType('funnel')}
                  className={`p-2 rounded-lg border text-center transition-colors min-h-[50px] flex flex-col items-center justify-center ${
                    reportType === 'funnel'
                      ? 'border-blue-200 bg-blue-50'
                      : 'border-gray-200 bg-white hover:bg-gray-50'
                  }`}
                >
                  <Filter className={`w-4 h-4 mb-1 ${reportType === 'funnel' ? 'text-blue-600' : 'text-gray-400'}`} />
                  <div className="text-xs font-medium text-gray-900 leading-tight">Funnel</div>
                </button>
              </div>
            </div>

            {/* Filters */}
            <div>
              <button
                onClick={() => setFiltersExpanded(!filtersExpanded)}
                className="flex items-center justify-between w-full text-left"
              >
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <h3 className="text-sm font-semibold text-gray-900">Filters</h3>
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${filtersExpanded ? 'rotate-180' : ''}`} />
              </button>
              {filtersExpanded && (
                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">No filters applied</p>
                </div>
              )}
            </div>

            {/* Metrics */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Metrics</h3>
              <div className="space-y-3">
                {[
                  { key: 'sessions', label: 'Sessions' },
                  { key: 'conversions', label: 'Conversions' },
                  { key: 'revenue', label: 'Revenue' },
                  { key: 'roi', label: 'ROI' },
                  { key: 'pageViews', label: 'Page Views' },
                  { key: 'bounceRate', label: 'Bounce Rate' },
                  { key: 'avgSessionDuration', label: 'Avg Session Duration' },
                  { key: 'newUsers', label: 'New Users' },
                  { key: 'returningUsers', label: 'Returning Users' },
                  { key: 'conversionRate', label: 'Conversion Rate' },
                  { key: 'costPerClick', label: 'Cost Per Click' },
                  { key: 'clickThroughRate', label: 'Click Through Rate' }
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{label}</span>
                    <button
                      onClick={() => toggleMetric(key as keyof typeof metrics)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        metrics[key as keyof typeof metrics] ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          metrics[key as keyof typeof metrics] ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full text-sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Custom Metric
                </Button>
              </div>
            </div>

            {/* Dimensions */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Dimensions</h3>
              <select
                value={dimension}
                onChange={(e) => setDimension(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Channel">Channel</option>
                <option value="Source">Source</option>
                <option value="Campaign">Campaign</option>
                <option value="Device">Device</option>
                <option value="Country">Country</option>
                <option value="City">City</option>
                <option value="Language">Language</option>
                <option value="Browser">Browser</option>
                <option value="Operating System">Operating System</option>
                <option value="Screen Resolution">Screen Resolution</option>
                <option value="Traffic Source">Traffic Source</option>
                <option value="Medium">Medium</option>
                <option value="Keyword">Keyword</option>
                <option value="Landing Page">Landing Page</option>
                <option value="Exit Page">Exit Page</option>
                <option value="User Type">User Type</option>
                <option value="Age Group">Age Group</option>
                <option value="Gender">Gender</option>
                <option value="Interest Category">Interest Category</option>
                <option value="Custom Dimension 1">Custom Dimension 1</option>
                <option value="Custom Dimension 2">Custom Dimension 2</option>
              </select>
            </div>

            {/* Time Range */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Time Range</h3>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Today">Today</option>
                <option value="Yesterday">Yesterday</option>
                <option value="Last 3 days">Last 3 days</option>
                <option value="Last 7 days">Last 7 days</option>
                <option value="Last 14 days">Last 14 days</option>
                <option value="Last 30 days">Last 30 days</option>
                <option value="Last 60 days">Last 60 days</option>
                <option value="Last 90 days">Last 90 days</option>
                <option value="Last 6 months">Last 6 months</option>
                <option value="Last year">Last year</option>
                <option value="Last 2 years">Last 2 years</option>
                <option value="This week">This week</option>
                <option value="Last week">Last week</option>
                <option value="This month">This month</option>
                <option value="Last month">Last month</option>
                <option value="This quarter">This quarter</option>
                <option value="Last quarter">Last quarter</option>
                <option value="This year">This year</option>
                <option value="Custom range">Custom range</option>
              </select>
            </div>

            {/* Chart Type */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Chart Type</h3>
              <select
                value={chartType}
                onChange={(e) => setChartType(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Line">Line Chart</option>
                <option value="Bar">Bar Chart</option>
                <option value="Column">Column Chart</option>
                <option value="Area">Area Chart</option>
                <option value="Pie">Pie Chart</option>
                <option value="Donut">Donut Chart</option>
                <option value="Scatter">Scatter Plot</option>
                <option value="Bubble">Bubble Chart</option>
                <option value="Radar">Radar Chart</option>
                <option value="Gauge">Gauge Chart</option>
                <option value="Heatmap">Heatmap</option>
                <option value="Treemap">Treemap</option>
                <option value="Sankey">Sankey Diagram</option>
                <option value="Funnel">Funnel Chart</option>
                <option value="Waterfall">Waterfall Chart</option>
                <option value="Candlestick">Candlestick Chart</option>
                <option value="Table">Data Table</option>
                <option value="Number">Number/Scorecard</option>
                <option value="Gauge">Gauge</option>
              </select>
            </div>

            {/* Apply Changes Button */}
            <Button className="w-full py-3 text-sm font-medium">
              Apply Changes
            </Button>
          </div>
        )}

        {/* Prompt Panel Content */}
        {activeTab === 'prompt' && (
          <div className="p-6">
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-900 mb-2">AI Assistant</h3>
                <p className="text-sm text-gray-600 mb-3">Describe what you want to analyze and I'll help you create the perfect report.</p>
                <textarea
                  placeholder="e.g., Show me conversion rates by channel over the last 30 days"
                  className="w-full p-3 border border-gray-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={4}
                />
                <Button className="w-full mt-3 text-sm">
                  Generate Report
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right Panel - Data Visualization */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Back Button */}
        <div className="mb-4">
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

        {/* Report Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              {isEditing ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={reportName}
                    onChange={(e) => handleNameChange(e.target.value)}
                    className="text-2xl font-bold text-gray-900 bg-transparent border-b border-gray-300 focus:outline-none focus:border-primary-500"
                    autoFocus
                  />
                  <textarea
                    value={reportDescription}
                    onChange={(e) => handleDescriptionChange(e.target.value)}
                    className="text-gray-600 bg-transparent border-b border-gray-300 focus:outline-none focus:border-primary-500 w-full resize-none"
                    rows={2}
                  />
                </div>
              ) : (
                <div 
                  className="cursor-pointer group"
                  onClick={handleRename}
                >
                  <h1 className="text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {reportName}
                    <Edit3 className="w-4 h-4 ml-2 inline text-gray-400 group-hover:text-primary-500" />
                    {hasUnsavedChanges && (
                      <span className="ml-2 text-xs text-orange-500 font-normal">(unsaved changes)</span>
                    )}
                  </h1>
                  <p className="text-gray-600 group-hover:text-primary-500 transition-colors">
                    {reportDescription}
                  </p>
                </div>
              )}
            </div>
            <div className="flex flex-col items-end space-y-2">
                   <div className="flex items-center space-x-2">
                     <Button variant="outline" size="sm" className="flex items-center space-x-1">
                       <Share className="w-4 h-4" />
                       <span>Share</span>
                     </Button>
                     <Button 
                       onClick={handleSave}
                       disabled={!hasUnsavedChanges && !isEditing}
                       variant={hasUnsavedChanges || isEditing ? 'primary' : 'outline'}
                       size="sm"
                       className="flex items-center space-x-1"
                     >
                       <Save className="w-4 h-4" />
                       <span>{hasUnsavedChanges ? 'Save Changes' : isEditing ? 'Save Report' : 'Saved'}</span>
                     </Button>
                   </div>
              <div className="flex items-center space-x-2">
                <select className="select text-sm">
                  <option>Weekly</option>
                </select>
                <select className="select text-sm">
                  <option>Last 14 days</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-6 gap-4 mb-6">
          {metricsData.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>

        {/* Line Chart */}
        <div className="card p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">% of Audience Engaged over time</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Show all data</span>
              <button className="p-1 hover:bg-gray-100 rounded">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>
          <LineChart data={chartData} />
        </div>

        {/* Data Table */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Audience Engagement (avg. over entire period)</h3>
          <DataTable data={tableData} />
        </div>
      </div>
    </div>
  )
}

export default ReportViewer
