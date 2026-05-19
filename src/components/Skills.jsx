import React from 'react';
import * as LucideIcons from 'lucide-react';
import portfolioData from '../data/portfolioData.json';

const Skills = () => {
  const { categories, certifications } = portfolioData.skills;

  return (
    <section id="skills">
      <h2 className="section-title">Skills & Expertise</h2>
      
      {/* Skills Grid with Devicons */}
      <div className="skills-grid">
        {categories.map((category, idx) => {
          const IconComponent = LucideIcons[category.iconName] || LucideIcons.Code2;
          return (
            <div className="skills-card" key={idx}>
              <div className="skills-card-title">
                <IconComponent size={24} className="cert-icon" />
                <h3>{category.title}</h3>
              </div>
              <div className="skills-list">
                {category.items.map((skill, i) => (
                  <div className="skill-item" key={i}>
                    <img src={skill.icon} alt={skill.name} className="skill-icon" />
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Certifications & Awards presented as better Cards */}
      <h3 className="cert-section-title">Certifications & Awards</h3>
      <div className="cert-grid">
        {certifications.map((cert, idx) => {
          const IconComponent = LucideIcons[cert.iconName] || LucideIcons.Award;
          return (
            <div className="cert-card" key={idx}>
              <div className="cert-card-icon">
                <IconComponent size={28} />
              </div>
              <div className="cert-card-content">
                <h4 className="cert-card-title">{cert.title}</h4>
                <span className="cert-card-issuer">{cert.issuer}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
