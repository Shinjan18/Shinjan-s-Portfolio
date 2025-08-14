import React, { useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundMusic from './components/BackgroundMusic';
import './App.css';

function App() {
  const bgMusicRef = useRef(null);

  useEffect(() => {
    // Initialize background music
    if (bgMusicRef.current) {
      bgMusicRef.current.initBackgroundMusic();
    }
  }, []);

  useEffect(() => {
    // Scroll reveal: add 'visible' to elements with 'reveal' when they enter viewport
    const revealElements = Array.from(document.querySelectorAll('.reveal'));
    if (revealElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="App">
      {/* Global HUD overlays */}
      <div className="hud-overlay scanlines" aria-hidden="true"></div>
      <div className="hud-overlay gridlines" aria-hidden="true"></div>
      
      {/* Background Music */}
      <BackgroundMusic ref={bgMusicRef} />
      
      <Header />
      <Hero />
      <main>
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
