import React, { useState } from 'react';
import Modal from 'react-modal';

Modal.setAppElement('#root');

function NodeForm({ isOpen, onRequestClose, onAddNode }) {
  const [label, setLabel] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (label.trim() !== '') {
      onAddNode(label);
      setLabel('');
      onRequestClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onRequestClose={onRequestClose} contentLabel="Add Node">
      <h3>Add Node</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Node Label" value={label} onChange={(e) => setLabel(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      <button onClick={onRequestClose}>Close</button>
    </Modal>
  );
}

export default NodeForm;
