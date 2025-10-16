export interface Report {
  id: string
  title: string
  description: string
  type: 'dashboard' | 'chart' | 'funnel'
  lastModified: string
  views: number
  editors: string[]
  createdAt: string
  metrics: string[]
  chartData: any[]
  tableData: any[]
}

export interface SaveReportData {
  title: string
  description: string
  metrics: string[]
  chartData: any[]
  tableData: any[]
}
