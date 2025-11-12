import React, { useState } from 'react';
import Modal from 'react-modal';

Modal.setAppElement('#root');

function EdgeForm({ isOpen, onRequestClose, onAddEdge }) {
  const [source, setSource] = useState('');
  const [target, setTarget] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (source && target) {
      onAddEdge(source, target);
      setSource('');
      setTarget('');
      onRequestClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onRequestClose={onRequestClose} contentLabel="Add Edge">
      <h3>Add Edge</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Source Node ID" value={source} onChange={(e) => setSource(e.target.value)} />
        <input type="text" placeholder="Target Node ID" value={target} onChange={(e) => setTarget(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      <button onClick={onRequestClose}>Close</button>
    </Modal>
  );
}

export default EdgeForm;
