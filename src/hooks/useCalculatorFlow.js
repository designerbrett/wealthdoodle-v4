import { useCallback, useEffect } from 'react'
import { useNodesState, useEdgesState, addEdge } from '@xyflow/react'

const calculateOperatorResult = (operator, inputValues) => {
  if (inputValues.length < 2) {
    return inputValues[0] || 0
  }

  const [a, b] = inputValues
  switch (operator) {
    case '+':
      return a + b
    case '-':
      return a - b
    case '*':
      return a * b
    case '/':
      return b !== 0 ? a / b : 0
    default:
      return 0
  }
}

const getInputValues = (node, edges, nodes) => {
  const inputEdges = edges.filter((edge) => edge.target === node.id)

  return inputEdges.map((edge) => {
    const sourceNode = nodes.find((n) => n.id === edge.source)
    if (sourceNode?.type === 'numberNode') {
      return sourceNode.data.value || 0
    } else if (sourceNode?.type === 'operatorNode') {
      return sourceNode.data.result || 0
    }
    return 0
  })
}

const getChartInputData = (node, edges, nodes) => {
  const inputEdges = edges.filter((edge) => edge.target === node.id)

  // Sort by target handle to maintain consistent order
  const sortedEdges = inputEdges.sort((a, b) => {
    const aHandle = parseInt(a.targetHandle?.split('-')[1] || '0')
    const bHandle = parseInt(b.targetHandle?.split('-')[1] || '0')
    return aHandle - bHandle
  })

  const values = []
  const labels = []

  sortedEdges.forEach((edge) => {
    const sourceNode = nodes.find((n) => n.id === edge.source)
    if (sourceNode) {
      let value = 0
      let nodeLabel = 'Value'

      if (sourceNode.type === 'numberNode') {
        value = sourceNode.data.value || 0
        nodeLabel = sourceNode.data.label || 'Number'
      } else if (sourceNode.type === 'operatorNode') {
        value = sourceNode.data.result || 0
        nodeLabel = sourceNode.data.label || 'Operator'
      }

      values.push(value)
      labels.push(nodeLabel)
    }
  })

  return { values, labels }
}

export const useCalculatorFlow = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  )

  // Calculate operator node results and update chart data based on connections
  useEffect(() => {
    setNodes((nds) => {
      const updatedNodes = nds.map((node) => {
        if (node.type === 'operatorNode') {
          const inputValues = getInputValues(node, edges, nds)
          const result = calculateOperatorResult(node.data.operator, inputValues)

          // Only update if result changed
          if (node.data.result !== result) {
            return {
              ...node,
              data: { ...node.data, result },
            }
          }
        } else if (node.type === 'chartNode') {
          const { values, labels } = getChartInputData(node, edges, nds)

          // Only update if data changed
          const valuesChanged = JSON.stringify(node.data.inputValues) !== JSON.stringify(values)
          const labelsChanged = JSON.stringify(node.data.inputLabels) !== JSON.stringify(labels)

          if (valuesChanged || labelsChanged) {
            return {
              ...node,
              data: { ...node.data, inputValues: values, inputLabels: labels },
            }
          }
        }

        return node
      })

      // Only return new array if something actually changed
      const hasChanges = updatedNodes.some((node, idx) => node !== nds[idx])
      return hasChanges ? updatedNodes : nds
    })
  }, [edges, nodes, setNodes])

  const addNumberNode = useCallback(() => {
    const nodeId = `${Date.now()}`
    const newNode = {
      id: nodeId,
      type: 'numberNode',
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: {
        label: 'Number',
        value: 0,
        onChange: (value) => {
          setNodes((nds) =>
            nds.map((n) =>
              n.id === nodeId ? { ...n, data: { ...n.data, value } } : n
            )
          )
        },
        onLabelChange: (label) => {
          setNodes((nds) =>
            nds.map((n) =>
              n.id === nodeId ? { ...n, data: { ...n.data, label } } : n
            )
          )
        },
      },
    }
    setNodes((nds) => [...nds, newNode])
  }, [setNodes])

  const addOperatorNode = useCallback(() => {
    const nodeId = `${Date.now()}`
    const newNode = {
      id: nodeId,
      type: 'operatorNode',
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: {
        label: 'Operator',
        operator: '+',
        onOperatorChange: (operator) => {
          setNodes((nds) =>
            nds.map((n) =>
              n.id === nodeId ? { ...n, data: { ...n.data, operator } } : n
            )
          )
        },
        onLabelChange: (label) => {
          setNodes((nds) =>
            nds.map((n) =>
              n.id === nodeId ? { ...n, data: { ...n.data, label } } : n
            )
          )
        },
      },
    }
    setNodes((nds) => [...nds, newNode])
  }, [setNodes])

  const addChartNode = useCallback(() => {
    const nodeId = `${Date.now()}`
    const newNode = {
      id: nodeId,
      type: 'chartNode',
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: {
        label: 'Chart',
        chartType: 'line',
        inputValues: [],
        inputLabels: [],
        onChartTypeChange: (chartType) => {
          setNodes((nds) =>
            nds.map((n) =>
              n.id === nodeId ? { ...n, data: { ...n.data, chartType } } : n
            )
          )
        },
        onLabelChange: (label) => {
          setNodes((nds) =>
            nds.map((n) =>
              n.id === nodeId ? { ...n, data: { ...n.data, label } } : n
            )
          )
        },
      },
    }
    setNodes((nds) => [...nds, newNode])
  }, [setNodes])

  return {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNumberNode,
    addOperatorNode,
    addChartNode,
  }
}
