import React from 'react';
import './ExperienceTimeline.css';

const ExperienceTimeline = ({ experiences }) => {
  return (
    <div className="timeline-container">
      <div className="timeline-line"></div>
      {experiences.map((exp, index) => (
        <div 
          key={index} 
          className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
          style={{ '--delay': `${index * 0.1}s` }}
        >
          <div className="timeline-dot">
            <span className="dot-icon">{exp.icon}</span>
          </div>
          <div className="timeline-content">
            <span className="timeline-date">{exp.date}</span>
            <h3 className="timeline-title">{exp.title}</h3>
            <p className="timeline-company">{exp.company}</p>
            <p className="timeline-description">{exp.description}</p>
            {exp.technologies && (
              <div className="timeline-tech">
                {exp.technologies.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExperienceTimeline;
