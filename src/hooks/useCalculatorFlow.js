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

export const useCalculatorFlow = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  )

  // Calculate operator node results based on connections
  useEffect(() => {
    setNodes((nds) => {
      const updatedNodes = nds.map((node) => {
        if (node.type !== 'operatorNode') {
          return node
        }

        const inputValues = getInputValues(node, edges, nds)
        const result = calculateOperatorResult(node.data.operator, inputValues)

        // Only update if result changed
        if (node.data.result !== result) {
          return {
            ...node,
            data: { ...node.data, result },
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
  }
}
