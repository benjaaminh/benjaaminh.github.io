import React from 'react';
import './OrbitNav.css';

const OrbitNav = ({ activeSection, onSelectSection }) => {
  const orbitItems = [
    { id: 'education', label: '🎓 Education', angle: 0 },
    { id: 'thesis', label: '📄 Thesis', angle: 72 },
    { id: 'experience', label: '💼 Experience', angle: 144 },
    { id: 'cloud', label: '☁️ Cloud', angle: 216 },
    { id: 'api', label: '🔌 API', angle: 288 },
  ];

  return (
    <div className="orbit-container">
      <div className="orbit-ring">
        {orbitItems.map((item) => (
          <div
            key={item.id}
            className={`orbit-item ${activeSection === item.id ? 'active' : ''}`}
            style={{ '--angle': `${item.angle}deg` }}
            onClick={() => onSelectSection(item.id)}
          >
            <span className="orbit-label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrbitNav;
