import { ReactFlow, MiniMap, Controls, Background } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import NumberNode from './components/NumberNode'
import OperatorNode from './components/OperatorNode'
import ChartNode from './components/ChartNode'
import { useCalculatorFlow } from './hooks/useCalculatorFlow'

const nodeTypes = {
  numberNode: NumberNode,
  operatorNode: OperatorNode,
  chartNode: ChartNode,
}

function App() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNumberNode,
    addOperatorNode,
    addChartNode,
  } = useCalculatorFlow()

  return (
    <div style={{ width: '100vw', height: '100vh' }} className="relative">
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 shadow-lg flex items-center justify-between">
        <h1 className="text-2xl font-bold">WealthDoodle</h1>
        <div className="flex gap-3">
          <button
            onClick={addNumberNode}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            + Add Number
          </button>
          <button
            onClick={addOperatorNode}
            className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            + Add Operator
          </button>
          <button
            onClick={addChartNode}
            className="bg-white text-green-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            + Add Chart
          </button>
        </div>
      </div>
      <div style={{ paddingTop: '64px', height: '100%' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
        >
          <Controls />
          <MiniMap />
          <Background variant="dots" gap={12} size={1} />
        </ReactFlow>
      </div>
    </div>
  )
}

export default App
