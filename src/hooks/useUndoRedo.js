import { useCallback, useRef } from 'react'

export const useUndoRedo = () => {
  const past = useRef([])
  const future = useRef([])

  const takeSnapshot = useCallback((nodes, edges) => {
    // Store a deep copy of the current state
    past.current.push({
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges)),
    })
    // Clear future when a new action is taken
    future.current = []

    // Limit history to 50 items to avoid memory issues
    if (past.current.length > 50) {
      past.current.shift()
    }
  }, [])

  const undo = useCallback((nodes, edges, setNodes, setEdges) => {
    if (past.current.length === 0) return

    // Save current state to future
    future.current.push({
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges)),
    })

    // Restore last state from past
    const lastState = past.current.pop()
    setNodes(lastState.nodes)
    setEdges(lastState.edges)
  }, [])

  const redo = useCallback((nodes, edges, setNodes, setEdges) => {
    if (future.current.length === 0) return

    // Save current state to past
    past.current.push({
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges)),
    })

    // Restore last state from future
    const nextState = future.current.pop()
    setNodes(nextState.nodes)
    setEdges(nextState.edges)
  }, [])

  const canUndo = useCallback(() => past.current.length > 0, [])
  const canRedo = useCallback(() => future.current.length > 0, [])

  return {
    takeSnapshot,
    undo,
    redo,
    canUndo,
    canRedo,
  }
}
