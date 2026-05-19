import React, { useState } from 'react';
import { Building2, Calendar } from 'lucide-react';
import portfolioData from '../data/portfolioData.json';

const ExperienceCard = ({ exp }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className={`experience-card-container ${isFlipped ? 'flipped' : ''}`}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className="experience-card-inner">
        {/* Front Side */}
        <div className="experience-card-front">
          <div className="card-glow"></div>
          <div className="exp-front-content">
            <h3 className="exp-role">{exp.role}</h3>
            <div className="exp-company-wrapper">
              {exp.companyLogo ? (
                <img 
                  src={exp.companyLogo} 
                  alt={exp.company} 
                  className="exp-company-logo"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    if (e.target.nextElementSibling) {
                      e.target.nextElementSibling.style.display = 'block';
                    }
                  }}
                />
              ) : null}
              <Building2 size={18} className="exp-icon" style={{ display: exp.companyLogo ? 'none' : 'block' }} />
              <span className="exp-company">{exp.company}</span>
            </div>
            <div className="exp-date-wrapper">
              <Calendar size={16} className="exp-icon-small" />
              <span className="exp-date">{exp.date}</span>
            </div>
          </div>
        </div>
        
        {/* Back Side */}
        <div className="experience-card-back">
          <ul className="exp-desc">
            {exp.description.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  const experiences = portfolioData.experiences;

  return (
    <section id="experience">
      <h2 className="section-title">Experience</h2>
      <div className="experience-grid">
        {experiences.map((exp, idx) => (
          <ExperienceCard key={idx} exp={exp} />
        ))}
      </div>
    </section>
  );
};

export default Experience;
