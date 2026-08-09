import React, { useState } from 'react';

import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page">
          <h1 style={{ color: '#ffffff', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
            Paradise Nursery
          </h1>
          <p style={{ 
            color: '#ffffff', 
            fontSize: '1.4rem', 
            fontWeight: '500',
            textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
            margin: '10px 0 25px 0'
          }}>
            Donde el verde se encuentra con la tranquilidad
          </p>
          <button className="get-started-btn" onClick={handleGetStartedClick}>
            Comenzar
          </button>
          <div style={{ marginTop: '40px' }}>
            <AboutUs />
          </div>
        </div>
      ) : (
        <ProductList />
      )}
    </div>
  );
}

export default App;