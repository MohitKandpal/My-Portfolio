import React from 'react';
import { Mail, Github, Linkedin, FileText } from 'lucide-react';
import portfolioData from '../data/portfolioData.json';

const Hero = () => {
  const { hero } = portfolioData;

  return (
    <section id="about" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <span className="hero-greeting">{hero.greeting}</span>
          <h1 className="hero-title">{hero.name}</h1>
          <h2 className="hero-subtitle">{hero.role}</h2>
          <p className="hero-desc">
            {hero.description}
          </p>
          <div className="hero-actions">
            <a href={`mailto:${hero.email}`} className="btn">
              <Mail size={18} /> Contact Me
            </a>
            <a href={hero.resumeLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <FileText size={18} /> Resume
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-image-bg"></div>
          {/* Fallback to placeholder if image not loaded, or use local if possible */}
          <img src={hero.imagePath} alt={hero.name} className="hero-image" onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(hero.name)}&size=350&background=1e1e1e&color=fff`; }} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
