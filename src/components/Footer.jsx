import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import portfolioData from '../data/portfolioData.json';

const Footer = () => {
  const { footer } = portfolioData;

  return (
    <footer className="footer">
      <div className="social-links">
        <a href={footer.github} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
          <Github size={24} />
        </a>
        <a href={footer.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
          <Linkedin size={24} />
        </a>
        <a href={`mailto:${footer.email}`} className="social-link" aria-label="Email">
          <Mail size={24} />
        </a>
      </div>
      <p className="footer-text">
        © {new Date().getFullYear()} Mohit Kandpal. {footer.text}
      </p>
    </footer>
  );
};

export default Footer;
