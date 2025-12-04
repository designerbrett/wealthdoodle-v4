import { memo, useState } from 'react'
import { Handle, Position } from '@xyflow/react'
import { useNodeLabel } from '../hooks/useNodeLabel'

function OperatorNode({ data, isConnectable, id }) {
  const [operator, setOperator] = useState(data.operator || '+')
  const {
    label,
    editingLabel,
    handleLabelDoubleClick,
    handleLabelChange,
    handleLabelBlur,
    handleLabelKeyDown,
  } = useNodeLabel(data.label || 'Operator')

  const handleOperatorChange = (e) => {
    const newOperator = e.target.value
    setOperator(newOperator)
    if (data.onOperatorChange) {
      data.onOperatorChange(newOperator)
    }
  }

  return (
    <div className="px-4 py-3 bg-white border-2 border-purple-500 rounded-lg shadow-lg min-w-[120px]">
      <Handle
        type="target"
        position={Position.Top}
        id="input-a"
        style={{ left: '30%' }}
        isConnectable={isConnectable}
        className="w-3 h-3 !bg-purple-500"
      />
      <Handle
        type="target"
        position={Position.Top}
        id="input-b"
        style={{ left: '70%' }}
        isConnectable={isConnectable}
        className="w-3 h-3 !bg-purple-500"
      />
      <div className="flex flex-col gap-2">
        {editingLabel ? (
          <input
            type="text"
            value={label}
            onChange={handleLabelChange}
            onBlur={() => handleLabelBlur(data.onLabelChange)}
            onKeyDown={(e) => handleLabelKeyDown(e, data.onLabelChange)}
            className="nodrag text-xs font-semibold text-gray-600 uppercase border border-purple-500 rounded px-1 focus:outline-none"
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
        <select
          value={operator}
          onChange={handleOperatorChange}
          className="nodrag text-lg font-bold text-center border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-purple-500 bg-white cursor-pointer"
        >
          <option value="+">+</option>
          <option value="-">−</option>
          <option value="*">×</option>
          <option value="/">÷</option>
        </select>
        <div className="text-xl font-bold text-center text-purple-600 border-t border-gray-200 pt-2">
          {data.result !== undefined ? data.result.toFixed(2) : '0.00'}
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
        className="w-3 h-3 !bg-purple-500"
      />
    </div>
  )
}

export default memo(OperatorNode)
