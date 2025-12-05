import { memo, useState } from 'react'
import { Handle, Position } from '@xyflow/react'
import { useNodeLabel } from '../hooks/useNodeLabel'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2'

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

function ChartNode({ data, isConnectable }) {
  const [chartType, setChartType] = useState(data.chartType || 'line')
  const {
    label,
    editingLabel,
    handleLabelDoubleClick,
    handleLabelChange,
    handleLabelBlur,
    handleLabelKeyDown,
  } = useNodeLabel(data.label || 'Chart')

  const handleChartTypeChange = (e) => {
    const newType = e.target.value
    setChartType(newType)
    if (data.onChartTypeChange) {
      data.onChartTypeChange(newType)
    }
  }

  // Prepare chart data from connected nodes
  const chartData = {
    labels: data.inputLabels || ['Value 1', 'Value 2', 'Value 3', 'Value 4', 'Value 5'],
    datasets: [
      {
        label: label,
        data: data.inputValues || [0, 0, 0, 0, 0],
        backgroundColor: [
          'rgba(59, 130, 246, 0.5)',   // blue-500
          'rgba(147, 51, 234, 0.5)',   // purple-500
          'rgba(236, 72, 153, 0.5)',   // pink-500
          'rgba(34, 197, 94, 0.5)',    // green-500
          'rgba(249, 115, 22, 0.5)',   // orange-500
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(147, 51, 234, 1)',
          'rgba(236, 72, 153, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(249, 115, 22, 1)',
        ],
        borderWidth: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: chartType === 'line' || chartType === 'bar' ? {
      y: {
        beginAtZero: true,
      },
    } : undefined,
  }

  const renderChart = () => {
    switch (chartType) {
      case 'line':
        return <Line data={chartData} options={options} />
      case 'bar':
        return <Bar data={chartData} options={options} />
      case 'pie':
        return <Pie data={chartData} options={options} />
      case 'doughnut':
        return <Doughnut data={chartData} options={options} />
      default:
        return <Line data={chartData} options={options} />
    }
  }

  return (
    <div className="px-4 py-3 bg-white border-2 border-green-500 rounded-lg shadow-lg min-w-[300px]">
      {/* Multiple input handles for connecting data sources */}
      {[0, 1, 2, 3, 4].map((i) => (
        <Handle
          key={`input-${i}`}
          type="target"
          position={Position.Left}
          id={`input-${i}`}
          style={{ top: `${20 + i * 15}%` }}
          isConnectable={isConnectable}
          className="w-3 h-3 !bg-green-500"
        />
      ))}

      <div className="flex flex-col gap-3">
        {editingLabel ? (
          <input
            type="text"
            value={label}
            onChange={handleLabelChange}
            onBlur={() => handleLabelBlur(data.onLabelChange)}
            onKeyDown={(e) => handleLabelKeyDown(e, data.onLabelChange)}
            className="nodrag text-xs font-semibold text-gray-600 uppercase border border-green-500 rounded px-1 focus:outline-none"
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
          value={chartType}
          onChange={handleChartTypeChange}
          className="nodrag text-sm font-medium text-center border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-green-500 bg-white cursor-pointer"
        >
          <option value="line">Line Chart</option>
          <option value="bar">Bar Chart</option>
          <option value="pie">Pie Chart</option>
          <option value="doughnut">Doughnut Chart</option>
        </select>

        <div className="w-[280px] h-[200px] flex items-center justify-center">
          {renderChart()}
        </div>

        <div className="text-xs text-gray-500 text-center border-t border-gray-200 pt-2">
          {data.inputValues?.length || 0} data points connected
        </div>
      </div>
    </div>
  )
}

export default memo(ChartNode)
