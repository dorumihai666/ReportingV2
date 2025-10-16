import React from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart3, TrendingUp, Flag } from 'lucide-react'

interface ContentItemProps {
  item: {
    id: string
    name: string
    type: 'dashboard' | 'chart' | 'funnel'
    lastModified: string
    views: number
    editors: string[]
  }
}

const ContentItem: React.FC<ContentItemProps> = ({ item }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    // Navigate to report viewer for dashboards and charts
    if (item.type === 'dashboard' || item.type === 'chart') {
      navigate(`/report/${item.id}`)
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'dashboard':
        return <BarChart3 className="w-4 h-4 text-gray-500" />
      case 'chart':
        return <TrendingUp className="w-4 h-4 text-gray-500" />
      case 'funnel':
        return <Flag className="w-4 h-4 text-gray-500" />
      default:
        return <BarChart3 className="w-4 h-4 text-gray-500" />
    }
  }

  const getEditorAvatar = (editor: string, index: number) => {
    const colors = [
      'bg-red-500',
      'bg-purple-500', 
      'bg-blue-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-pink-500',
      'bg-indigo-500'
    ]
    
    return (
      <div 
        key={index}
        className={`w-6 h-6 rounded-full ${colors[index % colors.length]} flex items-center justify-center text-white text-xs font-medium`}
      >
        {editor}
      </div>
    )
  }

  return (
    <div 
      className={`px-6 py-4 hover:bg-gray-50 ${(item.type === 'dashboard' || item.type === 'chart') ? 'cursor-pointer hover:shadow-sm transition-shadow' : 'cursor-default'}`}
      onClick={handleClick}
    >
      <div className="flex items-center">
        {/* Type Icon and Name */}
        <div className="flex items-center space-x-3 flex-1">
          {getTypeIcon(item.type)}
          <span className={`text-sm font-medium ${(item.type === 'dashboard' || item.type === 'chart') ? 'text-gray-900 hover:text-primary-600' : 'text-gray-900'}`}>
            {item.name}
            {(item.type === 'dashboard' || item.type === 'chart') && (
              <span className="ml-2 text-xs text-gray-400">(Click to view)</span>
            )}
          </span>
        </div>
        
        {/* Last Modified */}
        <div className="w-32">
          <span className="text-sm text-gray-500">{item.lastModified}</span>
        </div>
        
        {/* Views */}
        <div className="w-20">
          <span className="text-sm text-gray-500">{item.views} views</span>
        </div>
        
        {/* Editors */}
        <div className="w-24">
          <div className="flex items-center space-x-1">
            {item.editors.slice(0, 3).map((editor, index) => 
              getEditorAvatar(editor, index)
            )}
            {item.editors.length > 3 && (
              <span className="text-xs text-gray-500 ml-1">
                +{item.editors.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContentItem
