import React from 'react';
import './CloudBadges.css';

const CloudBadges = ({ certifications, services }) => {
  return (
    <div className="cloud-badges-container">
      {/* Certifications Section */}
      <div className="badges-section">
        <h3 className="badges-title">☁️ Certifications</h3>
        <div className="badges-grid">
          {certifications.map((cert, index) => (
            <div 
              key={index} 
              className="badge-card cert-badge"
              style={{ '--index': index }}
            >
              <span className="badge-icon">{cert.icon}</span>
              <span className="badge-name">{cert.name}</span>
              <span className="badge-provider">{cert.provider}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Services/Skills Section */}
      <div className="badges-section">
        <h3 className="badges-title">🔧 Services & Tools</h3>
        <div className="services-cloud">
          {services.map((service, index) => (
            <span 
              key={index} 
              className={`service-tag ${service.category}`}
              style={{ '--index': index }}
            >
              {service.icon} {service.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CloudBadges;
