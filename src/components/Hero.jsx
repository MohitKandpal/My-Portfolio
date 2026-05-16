import React from 'react';
import { Mail, Github, Linkedin, FileText } from 'lucide-react';

const Hero = () => {
  return (
    <section id="about" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <span className="hero-greeting">Hi there, I'm</span>
          <h1 className="hero-title">Mohit Kandpal</h1>
          <h2 className="hero-subtitle">Associate Staff Engineer @ Nagarro</h2>
          <p className="hero-desc">
            With over 6 years of experience developing enterprise applications using Java, Spring Boot, and Angular. 
            I specialize in Data Structures and Algorithms to solve complex engineering challenges, bridging the gap 
            between technical solutions and business needs.
          </p>
          <div className="hero-actions">
            <a href="mailto:mohit.mcs17.du@gmail.com" className="btn">
              <Mail size={18} /> Contact Me
            </a>
            <a href="/Source/Mohit_Kandpal_CV.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <FileText size={18} /> Resume
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-image-bg"></div>
          {/* Fallback to placeholder if image not loaded, or use local if possible */}
          <img src="/Source/Mohit_Kandpal.jpg" alt="Mohit Kandpal" className="hero-image" onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Mohit+Kandpal&size=350&background=1e1e1e&color=fff'; }} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
