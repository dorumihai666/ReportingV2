import React from 'react'
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface ChartData {
  month: string
  us: number
  uk: number
  dk: number
  fr: number
  de: number
}

interface LineChartProps {
  data: ChartData[]
}

const LineChart: React.FC<LineChartProps> = ({ data }) => {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="month" 
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            domain={[0, 75]}
            ticks={[0, 15, 30, 45, 60, 75]}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="us" 
            stroke="#8b4513" 
            strokeWidth={2}
            name="United States"
            dot={false}
          />
          <Line 
            type="monotone" 
            dataKey="uk" 
            stroke="#22c55e" 
            strokeWidth={2}
            name="United Kingdom"
            dot={false}
          />
          <Line 
            type="monotone" 
            dataKey="dk" 
            stroke="#3b82f6" 
            strokeWidth={2}
            name="Denmark"
            dot={false}
          />
          <Line 
            type="monotone" 
            dataKey="fr" 
            stroke="#f97316" 
            strokeWidth={2}
            name="France"
            dot={false}
          />
          <Line 
            type="monotone" 
            dataKey="de" 
            stroke="#ef4444" 
            strokeWidth={2}
            name="Germany"
            dot={false}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default LineChart
