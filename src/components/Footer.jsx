import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="social-links">
        <a href="https://github.com/MohitKandpal" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
          <Github size={24} />
        </a>
        <a href="https://linkedin.com/in/mohitkandpal/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
          <Linkedin size={24} />
        </a>
        <a href="mailto:mohit.mcs17.du@gmail.com" className="social-link" aria-label="Email">
          <Mail size={24} />
        </a>
      </div>
      <p className="footer-text">
        © {new Date().getFullYear()} Mohit Kandpal. Built with React & Vite.
      </p>
    </footer>
  );
};

export default Footer;
