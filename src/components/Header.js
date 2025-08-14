import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    closeMenu();
  };

  return (
    <header className="site-header">
      <nav className="nav">
        <a href="#hero" className="logo" aria-label="Go to top" onClick={() => scrollToSection('hero')}>
          SV
        </a>
        
        <div className="nav-controls">
          <button id="bg-music-toggle" className="bg-music-toggle" aria-label="Toggle background music" aria-pressed="false">
            <span className="icon-music"></span>
          </button>
          <button id="audio-toggle" className="audio-toggle" aria-label="Toggle ambient audio" aria-pressed="false">
            <span className="icon-sound"></span>
          </button>
        </div>
        
        <button 
          className={`burger ${isMenuOpen ? 'active' : ''}`} 
          aria-label="Toggle navigation" 
          aria-expanded={isMenuOpen} 
          aria-controls="nav-menu"
          onClick={toggleMenu}
        >
          <span></span><span></span><span></span>
        </button>
        
        <ul id="nav-menu" className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <li><a href="#about" onClick={() => scrollToSection('about')}>About</a></li>
          <li><a href="#skills" onClick={() => scrollToSection('skills')}>Skills</a></li>
          <li><a href="#projects" onClick={() => scrollToSection('projects')}>Projects</a></li>
          <li><a href="#timeline" onClick={() => scrollToSection('timeline')}>Timeline</a></li>
          <li><a href="#certifications" onClick={() => scrollToSection('certifications')}>Certifications</a></li>
          <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
