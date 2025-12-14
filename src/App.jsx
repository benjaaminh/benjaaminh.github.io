import React, { useState } from 'react';
import './App.css';
import { portfolioData } from './portfolioData';
import IsometricStack from './IsometricStack';
import CategoryCards from './components/CategoryCards';
import ExperienceTimeline from './components/ExperienceTimeline';
import CloudBadges from './components/CloudBadges';

function App() {
  // State to keep track of what content to show. Default to 'about'.
  const [activeSection, setActiveSection] = useState('about');

  // Get the data for the currently active section
  const currentData = portfolioData[activeSection];

  // Check if we're viewing a special section that needs custom rendering
  const isExperienceView = activeSection === 'experience';
  const isCloudOrApiView = activeSection === 'cloud' || activeSection === 'api';
  const isCardSection = ['education', 'thesis', 'experience', 'cloud', 'api'].includes(activeSection);

  // Render special content based on section
  const renderLeftContent = () => {
    if (isExperienceView && currentData.timeline) {
      return <ExperienceTimeline experiences={currentData.timeline} />;
    }
    
    if (isCloudOrApiView && currentData.certifications) {
      return (
        <CloudBadges 
          certifications={currentData.certifications} 
          services={currentData.services || []}
        />
      );
    }

    // Education special rendering
    if (activeSection === 'education' && currentData.degrees) {
      return (
        <div className="education-cards">
          {currentData.degrees.map((deg, idx) => (
            <div key={idx} className="edu-card">
              <span className="edu-icon">{deg.icon}</span>
              <h3>{deg.degree}</h3>
              <p className="edu-school">{deg.school}</p>
              <p className="edu-year">{deg.year}</p>
              <p className="edu-focus">{deg.focus}</p>
            </div>
          ))}
        </div>
      );
    }

    // Thesis special rendering  
    if (activeSection === 'thesis' && currentData.highlights) {
      return (
        <div className="thesis-content">
          <p>{currentData.leftContent}</p>
          <ul className="thesis-highlights">
            {currentData.highlights.map((h, idx) => (
              <li key={idx}>{h}</li>
            ))}
          </ul>
        </div>
      );
    }

    return <p>{currentData.leftContent}</p>;
  };

  return (
    <div className="app-container">
      {/* --- Header Navigation --- */}
      <header className="main-header">
        <nav>
          <ul className="nav-list main-nav">
            <li className={activeSection === 'about' ? 'active-link' : ''} onClick={() => setActiveSection('about')}>About Me</li>
            <li className={activeSection === 'projects' ? 'active-link' : ''} onClick={() => setActiveSection('projects')}>Projects</li>
          </ul>
        </nav>
      </header>

      {/* --- Main Content Grid --- */}
      <main className="main-grid">
        
        {/* Left Content Box */}
        <section className={`content-box left-box ${isExperienceView ? 'expanded' : ''}`}>
          <h2>{currentData.title}</h2>
          {renderLeftContent()}
        </section>

        {/* Center: Stack + Category Cards below */}
        <section className="center-column">
          <div className="stack-wrapper">
            <IsometricStack 
              onSelectLayer={setActiveSection} 
              activeLayer={activeSection}
            />
          </div>
          
          {/* Category Cards below the stack */}
          <CategoryCards 
            activeSection={activeSection}
            onSelectSection={setActiveSection}
          />
        </section>

        {/* Right Content Box */}
        <section className="content-box right-box">
           <h2>{isCardSection ? 'Overview' : 'Details / Tech Used'}</h2>
           <p>{currentData.rightContent}</p>
           
           {/* Show stack legend when viewing stack layers */}
           {!isCardSection && (
             <div className="stack-legend">
               <p className="legend-hint">💡 Click stack layers to explore my tech expertise</p>
             </div>
           )}
        </section>

      </main>
    </div>
  );
}

export default App;