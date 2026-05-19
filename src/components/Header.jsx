import React, { useEffect, useState } from 'react';
import { Hexagon, Sun, Moon } from 'lucide-react';

const Header = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'glass' : ''}`}>
      <div className="header-logo" style={{ display: 'flex', alignItems: 'center' }}>
        <Hexagon size={32} color="var(--accent)" strokeWidth={2.5} />
      </div>
      <nav className="nav-links" style={{ display: 'flex', alignItems: 'center' }}>
        <a href="#about" className="nav-link">About</a>
        <a href="#experience" className="nav-link">Experience</a>
        <a href="#skills" className="nav-link">Skills</a>
        <button 
          onClick={toggleTheme} 
          className="nav-link" 
          style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '0.5rem' }}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
    </header>
  );
};

export default Header;
