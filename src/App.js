import React, { useState } from 'react';
import Diagram from './components/Diagram';
import Sidebar from './components/Sidebar';
import NodeForm from './components/NodeForm';
import EdgeForm from './components/EdgeForm';
import metadata from './metadata.json';
import './App.css';

function App() {
  const [refresh, setRefresh] = useState(false);
  const [isNodeModalOpen, setIsNodeModalOpen] = useState(false);
  const [isEdgeModalOpen, setIsEdgeModalOpen] = useState(false);

  const handleAddNode = (label) => {
    const data = JSON.parse(localStorage.getItem('diagramData')) || metadata;
    const newNode = {
      id: `${data.nodes.length + 1}`,
      type: 'default',
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { label }
    };
    data.nodes.push(newNode);
    localStorage.setItem('diagramData', JSON.stringify(data));
    setRefresh(!refresh);
  };

  const handleAddEdge = (source, target) => {
    const data = JSON.parse(localStorage.getItem('diagramData')) || metadata;
    const newEdge = {
      id: `e${data.edges.length + 1}`,
      source,
      target,
      type: 'smoothstep'
    };
    data.edges.push(newEdge);
    localStorage.setItem('diagramData', JSON.stringify(data));
    setRefresh(!refresh);
  };

  const handleReset = () => {
    localStorage.setItem('diagramData', JSON.stringify(metadata));
    setRefresh(!refresh);
  };

  return (
    <div className="app-container">
      <Sidebar
        onAddNode={() => setIsNodeModalOpen(true)}
        onAddEdge={() => setIsEdgeModalOpen(true)}
        onReset={handleReset}
      />

      <div className="main-content">
        <Diagram refresh={refresh} />
      </div>

      <NodeForm
        isOpen={isNodeModalOpen}
        onRequestClose={() => setIsNodeModalOpen(false)}
        onAddNode={handleAddNode}
      />

      <EdgeForm
        isOpen={isEdgeModalOpen}
        onRequestClose={() => setIsEdgeModalOpen(false)}
        onAddEdge={handleAddEdge}
      />
    </div>
  );
}

export default App;
