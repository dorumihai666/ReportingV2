import React from 'react'
import { Info } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string
  info?: boolean
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, info }) => {
  return (
    <div className="card p-4">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="text-sm font-medium text-gray-600 mb-1">{title}</h4>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        {info && (
          <button className="p-1 hover:bg-gray-100 rounded">
            <Info className="w-4 h-4 text-gray-400" />
          </button>
        )}
      </div>
    </div>
  )
}

export default MetricCard
