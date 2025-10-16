import React, { useState } from 'react'
import { X, Save } from 'lucide-react'
import Button from './Button'

interface SaveReportModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (title: string, description: string) => void
  initialTitle?: string
  initialDescription?: string
}

const SaveReportModal: React.FC<SaveReportModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialTitle = '',
  initialDescription = ''
}) => {
  const [title, setTitle] = useState(initialTitle)
  const [description, setDescription] = useState(initialDescription)

  const handleSave = () => {
    if (title.trim()) {
      onSave(title.trim(), description.trim())
      onClose()
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSave()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Save Report</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="p-1"
          >
            <X className="w-5 h-5 text-gray-500" />
          </Button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Report Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Enter report title..."
              className="input w-full"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="What question does this report answer?"
              className="input w-full h-20 resize-none"
            />
          </div>

          <div className="text-xs text-gray-500">
            Press Ctrl+Enter to save quickly
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 mt-6">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!title.trim()}
            className="flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Report</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default SaveReportModal
