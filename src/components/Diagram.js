import React, { useState, useEffect, useCallback } from 'react';
import ReactFlow, {
  addEdge,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState
} from 'reactflow';
import 'reactflow/dist/style.css';
import metadata from '../metadata.json';

function Diagram({ refresh }) {
  const saved = JSON.parse(localStorage.getItem('diagramData'));
  const [nodes, setNodes, onNodesChange] = useNodesState(saved?.nodes || metadata.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(saved?.edges || metadata.edges);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, type: 'smoothstep' }, eds)),
    [setEdges]
  );

  useEffect(() => {
    localStorage.setItem('diagramData', JSON.stringify({ nodes, edges }));
  }, [nodes, edges]);

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem('diagramData')) || metadata;
    setNodes(savedData.nodes);
    setEdges(savedData.edges);
  }, [refresh]);

  return (
    <div className="diagram">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background color="#aaa" gap={16} />
      </ReactFlow>
    </div>
  );
}

export default Diagram;
