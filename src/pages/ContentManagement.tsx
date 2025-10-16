import React, { useState } from 'react'
import { BarChart3, Users, TrendingUp, Flag, BookOpen, Beaker, FileText } from 'lucide-react'
import ContentItem from '../components/ContentItem'
import { useReports } from '../hooks/useReports'
import Button from '../components/Button'

interface ContentItem {
  id: string
  name: string
  type: 'dashboard' | 'chart' | 'funnel'
  lastModified: string
  views: number
  editors: string[]
}

const ContentManagement: React.FC = () => {
  const { reports } = useReports()
  const [filters, setFilters] = useState({
    editors: '',
    space: '',
    type: [] as string[],
    archived: false,
    project: '',
    lastModified: 'Any time'
  })

  // Convert reports to content items format
  const contentItems: ContentItem[] = reports.map(report => ({
    id: report.id,
    name: report.title,
    type: report.type,
    lastModified: report.lastModified,
    views: report.views,
    editors: report.editors
  }))


  const handleTypeFilter = (type: string) => {
    setFilters(prev => ({
      ...prev,
      type: prev.type.includes(type) 
        ? prev.type.filter(t => t !== type)
        : [...prev.type, type]
    }))
  }

  const clearAllFilters = () => {
    setFilters({
      editors: '',
      space: '',
      type: [],
      archived: false,
      project: '',
      lastModified: 'Any time'
    })
  }

  return (
    <div className="flex h-full">
      {/* Main Content Area */}
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">All Content</h1>
          <p className="text-lg text-gray-600">{contentItems.length} items</p>
        </div>

        {/* Content Table */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
          {/* Table Header */}
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center">
              {/* Name Column */}
              <div className="flex items-center space-x-3 flex-1">
                <div className="w-4"></div> {/* Spacer for icon */}
                <span className="text-sm font-semibold text-gray-700">Name</span>
              </div>
              
              {/* Last Modified Column */}
              <div className="w-32">
                <span className="text-sm font-semibold text-gray-700">Last modified</span>
              </div>
              
              {/* Views Column */}
              <div className="w-20">
                <span className="text-sm font-semibold text-gray-700">Views</span>
              </div>
              
              {/* Editors Column */}
              <div className="w-24">
                <span className="text-sm font-semibold text-gray-700">Editors</span>
              </div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-200">
            {contentItems.map((item) => (
              <ContentItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Filter Sidebar */}
      <div className="w-80 bg-gray-50 p-6 overflow-y-auto border-l border-gray-100">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-semibold text-gray-900">Filter</h2>
          <Button 
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
          >
            Clear All
          </Button>
        </div>

        {/* Editors Filter */}
        <div className="mb-8">
          <label className="block text-lg font-semibold text-gray-900 mb-4">Editors</label>
          <input
            type="text"
            placeholder="Search editors..."
            value={filters.editors}
            onChange={(e) => setFilters(prev => ({ ...prev, editors: e.target.value }))}
            className="input w-full"
          />
        </div>

        {/* Space Filter */}
        <div className="mb-8">
          <label className="block text-lg font-semibold text-gray-900 mb-4">Space</label>
          <input
            type="text"
            placeholder="In any space"
            value={filters.space}
            onChange={(e) => setFilters(prev => ({ ...prev, space: e.target.value }))}
            className="input w-full"
          />
        </div>

        {/* Type Filter */}
        <div className="mb-8">
          <label className="block text-lg font-semibold text-gray-900 mb-4">Type</label>
          <div className="space-y-2">
            {[
              { type: 'chart', label: 'Chart', icon: <TrendingUp className="w-4 h-4" /> },
              { type: 'cohort', label: 'Cohort', icon: <Users className="w-4 h-4" /> },
              { type: 'dashboard', label: 'Dashboard', icon: <BarChart3 className="w-4 h-4" /> },
              { type: 'experiment', label: 'Experiment', icon: <Beaker className="w-4 h-4" /> },
              { type: 'flag', label: 'Flag', icon: <Flag className="w-4 h-4" /> },
              { type: 'notebook', label: 'Notebook', icon: <BookOpen className="w-4 h-4" /> },
              { type: 'guide', label: 'Guide', icon: <BookOpen className="w-4 h-4" /> },
              { type: 'survey', label: 'Survey', icon: <FileText className="w-4 h-4" /> }
            ].map(({ type, label, icon }) => (
              <label key={type} className="flex items-center space-x-3 cursor-pointer p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <input
                  type="checkbox"
                  checked={filters.type.includes(type)}
                  onChange={() => handleTypeFilter(type)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 h-4 w-4"
                />
                <div className="text-gray-500">{icon}</div>
                <span className="text-sm font-medium text-gray-700">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Content is... Filter */}
        <div className="mb-8">
          <label className="block text-lg font-semibold text-gray-900 mb-4">Content is...</label>
          <label className="flex items-center space-x-3 cursor-pointer p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <input
              type="checkbox"
              checked={filters.archived}
              onChange={(e) => setFilters(prev => ({ ...prev, archived: e.target.checked }))}
              className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 h-4 w-4"
            />
            <span className="text-sm font-medium text-gray-700">Archived</span>
          </label>
        </div>

        {/* Project Filter */}
        <div className="mb-8">
          <label className="block text-lg font-semibold text-gray-900 mb-4">Project</label>
          <input
            type="text"
            placeholder="Filter by project"
            value={filters.project}
            onChange={(e) => setFilters(prev => ({ ...prev, project: e.target.value }))}
            className="input w-full"
          />
        </div>

        {/* Last modified Filter */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">Last modified</label>
          <select
            value={filters.lastModified}
            onChange={(e) => setFilters(prev => ({ ...prev, lastModified: e.target.value }))}
            className="select w-full"
          >
            <option>Any time</option>
            <option>Last 24 hours</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Last year</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default ContentManagement
