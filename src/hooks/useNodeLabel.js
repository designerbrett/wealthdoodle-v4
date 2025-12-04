import { useState } from 'react'

export const useNodeLabel = (initialLabel = '') => {
  const [label, setLabel] = useState(initialLabel)
  const [editingLabel, setEditingLabel] = useState(false)

  const handleLabelDoubleClick = () => {
    setEditingLabel(true)
  }

  const handleLabelChange = (e) => {
    setLabel(e.target.value)
  }

  const handleLabelBlur = (onLabelChange) => {
    setEditingLabel(false)
    if (onLabelChange) {
      onLabelChange(label)
    }
  }

  const handleLabelKeyDown = (e, onLabelChange) => {
    if (e.key === 'Enter') {
      setEditingLabel(false)
      if (onLabelChange) {
        onLabelChange(label)
      }
    }
  }

  return {
    label,
    setLabel,
    editingLabel,
    handleLabelDoubleClick,
    handleLabelChange,
    handleLabelBlur,
    handleLabelKeyDown,
  }
}
