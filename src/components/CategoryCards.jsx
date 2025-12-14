import React from 'react';
import './CategoryCards.css';

const CategoryCards = ({ activeSection, onSelectSection }) => {
  const categories = [
    { id: 'education', label: 'Education', icon: '🎓', color: '#3498db' },
    { id: 'thesis', label: 'Thesis', icon: '📄', color: '#9b59b6' },
    { id: 'experience', label: 'Experience', icon: '💼', color: '#e67e22' },
    { id: 'cloud', label: 'Cloud', icon: '☁️', color: '#1abc9c' },
    { id: 'api', label: 'API', icon: '🔌', color: '#e74c3c' },
  ];

  return (
    <div className="category-cards">
      {categories.map((cat) => (
        <button
          key={cat.id}
          className={`category-card ${activeSection === cat.id ? 'active' : ''}`}
          style={{ '--card-color': cat.color }}
          onClick={() => onSelectSection(cat.id)}
        >
          <span className="card-icon">{cat.icon}</span>
          <span className="card-label">{cat.label}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryCards;
