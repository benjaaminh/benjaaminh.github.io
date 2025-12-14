import React from 'react';

const IsometricStack = ({ onSelectLayer, activeLayer }) => {
  // Helper to determine if a layer is active for styling
  const isActive = (layerName) => activeLayer === layerName ? 'active' : '';

  return (
    <div className="stack-container">
      <div className="isometric-stack">
        {/* Top Layer - DevOps */}
        <div 
          className={`stack-layer layer-devops ${isActive('devops')}`} 
          onClick={() => onSelectLayer('devops')}
        >
          <span className="layer-text">DevOps & Infra</span>
        </div>

        {/* Upper Middle - Backend */}
        <div 
          className={`stack-layer layer-backend ${isActive('backend')}`}
          onClick={() => onSelectLayer('backend')}
        >
           <span className="layer-text">Backend & APIs</span>
        </div>

         {/* Lower Middle - Database */}
         <div 
          className={`stack-layer layer-db ${isActive('database')}`}
          onClick={() => onSelectLayer('database')}
        >
           <span className="layer-text">Database</span>
        </div>

        {/* Bottom Layer - Frontend */}
        <div 
          className={`stack-layer layer-frontend ${isActive('frontend')}`}
          onClick={() => onSelectLayer('frontend')}
        >
           <span className="layer-text">Frontend UI</span>
        </div>
      </div>
    </div>
  );
};

export default IsometricStack;