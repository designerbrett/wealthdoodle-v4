import { memo, useState } from 'react'
import { Handle, Position } from '@xyflow/react'
import { useNodeLabel } from '../hooks/useNodeLabel'

function NumberNode({ data, isConnectable, id }) {
  const [value, setValue] = useState(data.value || 0)
  const {
    label,
    editingLabel,
    handleLabelDoubleClick,
    handleLabelChange,
    handleLabelBlur,
    handleLabelKeyDown,
  } = useNodeLabel(data.label || 'Number')

  const handleChange = (e) => {
    const newValue = parseFloat(e.target.value) || 0
    setValue(newValue)
    if (data.onChange) {
      data.onChange(newValue)
    }
  }

  return (
    <div className="px-4 py-3 bg-white border-2 border-blue-500 rounded-lg shadow-lg min-w-[120px]">
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        className="w-3 h-3 !bg-blue-500"
      />
      <div className="flex flex-col gap-2">
        {editingLabel ? (
          <input
            type="text"
            value={label}
            onChange={handleLabelChange}
            onBlur={() => handleLabelBlur(data.onLabelChange)}
            onKeyDown={(e) => handleLabelKeyDown(e, data.onLabelChange)}
            className="nodrag text-xs font-semibold text-gray-600 uppercase border border-blue-500 rounded px-1 focus:outline-none"
            autoFocus
          />
        ) : (
          <label
            onDoubleClick={handleLabelDoubleClick}
            className="text-xs font-semibold text-gray-600 uppercase cursor-pointer"
          >
            {label}
          </label>
        )}
        <input
          type="number"
          value={value}
          onChange={handleChange}
          className="nodrag text-lg font-bold text-center border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-blue-500"
        />
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
        className="w-3 h-3 !bg-blue-500"
      />
    </div>
  )
}

export default memo(NumberNode)
