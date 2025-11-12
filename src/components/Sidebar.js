import React from 'react';

function Sidebar({ onAddNode, onAddEdge, onReset }) {
  return (
    <div className="sidebar">
      <h3>Diagram Controls</h3>
      <button onClick={onAddNode}>➕ Add Node</button>
      <button onClick={onAddEdge}>🔗 Add Edge</button>
      <button onClick={onReset}>🔄 Reset Diagram</button>
    </div>
  );
}

export default Sidebar;
