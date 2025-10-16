import { useState, useEffect } from 'react'
import { Report, SaveReportData } from '../types/Report'

// Mock data for existing reports
const mockReports: Report[] = [
  {
    id: '1',
    title: 'Untitled Dashboard',
    description: 'Default dashboard description',
    type: 'dashboard',
    lastModified: '2 days ago',
    views: 0,
    editors: ['SV', 'OD'],
    createdAt: '2024-01-15',
    metrics: ['Avg. Event Count', 'Avg. Channels Count', 'Avg. Sessions Count'],
    chartData: [],
    tableData: []
  },
  {
    id: '2',
    title: 'sxacsacas',
    description: 'Chart analysis',
    type: 'chart',
    lastModified: '1 year ago',
    views: 22,
    editors: ['SV'],
    createdAt: '2023-01-15',
    metrics: ['%Audience Engaged'],
    chartData: [],
    tableData: []
  },
  {
    id: '3',
    title: 'App Device Metrics',
    description: 'Device performance metrics',
    type: 'dashboard',
    lastModified: '1 month ago',
    views: 303,
    editors: ['SV', 'OD', 'AB'],
    createdAt: '2024-01-10',
    metrics: ['Avg. Event Count', 'Avg. Sessions Count'],
    chartData: [],
    tableData: []
  },
  {
    id: '4',
    title: 'Who viewed the data modelling schedule page?',
    description: 'Page view analysis',
    type: 'chart',
    lastModified: '10 days ago',
    views: 15,
    editors: ['SV'],
    createdAt: '2024-01-20',
    metrics: ['Avg. Event Count'],
    chartData: [],
    tableData: []
  },
  {
    id: '5',
    title: 'Dreamdata demand',
    description: 'Demand analysis dashboard',
    type: 'dashboard',
    lastModified: '5 months ago',
    views: 5,
    editors: ['SV', 'OD'],
    createdAt: '2023-08-15',
    metrics: ['Avg. Channels Count'],
    chartData: [],
    tableData: []
  },
  {
    id: '6',
    title: 'any page to demo request',
    description: 'Conversion funnel analysis',
    type: 'funnel',
    lastModified: '2 years ago',
    views: 1,
    editors: ['SV'],
    createdAt: '2022-01-15',
    metrics: ['%Audience Engaged'],
    chartData: [],
    tableData: []
  },
  {
    id: '7',
    title: 'Application Engagement',
    description: 'Application usage metrics',
    type: 'dashboard',
    lastModified: '2 years ago',
    views: 33,
    editors: ['SV', 'OD', 'AB', 'CD'],
    createdAt: '2022-01-10',
    metrics: ['Avg. Event Count', 'Avg. Sessions Count', 'Avg. Channels Count'],
    chartData: [],
    tableData: []
  },
  {
    id: '8',
    title: 'same day conversion of free signup page',
    description: 'Signup conversion analysis',
    type: 'funnel',
    lastModified: '2 years ago',
    views: 4,
    editors: ['SV'],
    createdAt: '2022-01-05',
    metrics: ['%Audience Engaged'],
    chartData: [],
    tableData: []
  },
  {
    id: '9',
    title: 'Untitled Dashboard',
    description: 'Another dashboard',
    type: 'dashboard',
    lastModified: '2 years ago',
    views: 39,
    editors: ['SV', 'OD'],
    createdAt: '2022-01-01',
    metrics: ['Avg. Event Count'],
    chartData: [],
    tableData: []
  },
  {
    id: '10',
    title: 'All conversion events by event',
    description: 'Event conversion analysis',
    type: 'chart',
    lastModified: '2 years ago',
    views: 0,
    editors: ['SV'],
    createdAt: '2021-12-15',
    metrics: ['Avg. Event Count'],
    chartData: [],
    tableData: []
  },
  {
    id: '11',
    title: 'Unique non DD users to website - daily',
    description: 'Daily user analysis',
    type: 'chart',
    lastModified: '2 years ago',
    views: 0,
    editors: ['SV'],
    createdAt: '2021-12-10',
    metrics: ['Avg. Sessions Count'],
    chartData: [],
    tableData: []
  },
  {
    id: '12',
    title: 'Add average number of login per month',
    description: 'Login frequency analysis',
    type: 'chart',
    lastModified: '2 years ago',
    views: 0,
    editors: ['SV'],
    createdAt: '2021-12-05',
    metrics: ['Avg. Sessions Count'],
    chartData: [],
    tableData: []
  },
  {
    id: '13',
    title: 'Upgrade requests',
    description: 'Upgrade request tracking',
    type: 'dashboard',
    lastModified: '2 years ago',
    views: 0,
    editors: ['SV'],
    createdAt: '2021-11-15',
    metrics: ['Avg. Event Count'],
    chartData: [],
    tableData: []
  }
]

export const useReports = () => {
  const [reports, setReports] = useState<Report[]>([])

  useEffect(() => {
    // Load reports from localStorage or use mock data
    const savedReports = localStorage.getItem('savedReports')
    if (savedReports) {
      setReports(JSON.parse(savedReports))
    } else {
      setReports(mockReports)
    }
  }, [])

  const saveReport = (reportData: SaveReportData) => {
    const newReport: Report = {
      id: Date.now().toString(),
      title: reportData.title,
      description: reportData.description,
      type: 'dashboard',
      lastModified: 'Just now',
      views: 0,
      editors: ['SV'],
      createdAt: new Date().toISOString().split('T')[0],
      metrics: reportData.metrics,
      chartData: reportData.chartData,
      tableData: reportData.tableData
    }

    const updatedReports = [newReport, ...reports]
    setReports(updatedReports)
    localStorage.setItem('savedReports', JSON.stringify(updatedReports))
    return newReport
  }

  const updateReport = (id: string, reportData: Partial<SaveReportData>) => {
    const updatedReports = reports.map(report => 
      report.id === id 
        ? { 
            ...report, 
            ...reportData,
            lastModified: 'Just now'
          }
        : report
    )
    setReports(updatedReports)
    localStorage.setItem('savedReports', JSON.stringify(updatedReports))
  }

  const getReport = (id: string) => {
    return reports.find(report => report.id === id)
  }

  return {
    reports,
    saveReport,
    updateReport,
    getReport
  }
}
