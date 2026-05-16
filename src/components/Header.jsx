import React, { useEffect, useState } from 'react';
import { Hexagon } from 'lucide-react';

const Header = () => {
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
      <nav className="nav-links">
        <a href="#about" className="nav-link">About</a>
        <a href="#experience" className="nav-link">Experience</a>
        <a href="#skills" className="nav-link">Skills</a>
      </nav>
    </header>
  );
};

export default Header;
