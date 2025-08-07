import React, { useState } from 'react';
import LayoutSelectionModal from './components/LayoutSelectionModal';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLayout, setSelectedLayout] = useState(null);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSelectLayout = (layout) => {
    setSelectedLayout(layout);
    console.log('Selected layout:', layout);
  };

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1>Layout Chooser Demo</h1>
          <p>Click the button below to open the layout selection modal</p>
        </header>

        <main className="app-main">
          <button 
            className="open-modal-button"
            onClick={handleOpenModal}
          >
            Choose Layout
          </button>

          {selectedLayout && (
            <div className="selected-layout-info">
              <h3>Selected Layout:</h3>
              <div className="layout-info-card">
                <img 
                  src={selectedLayout.thumbnail} 
                  alt={selectedLayout.name}
                  className="layout-info-thumbnail"
                />
                <div className="layout-info-content">
                  <h4>{selectedLayout.name}</h4>
                  <span className="layout-info-category">{selectedLayout.category}</span>
                  <p>{selectedLayout.description}</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <LayoutSelectionModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSelectLayout={handleSelectLayout}
      />
    </div>
  );
}

export default App; 