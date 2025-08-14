import React, { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * DPR);
    canvas.height = Math.floor(height * DPR);
    ctx.scale(DPR, DPR);

    const colors = ['#ff2bd1', '#34a1ff', '#29ffc6', '#b039ff'];
    const isMobile = window.innerWidth <= 768;
    const particleCount = isMobile ? 
      Math.floor(Math.min(40, Math.max(20, width / 20))) : 
      Math.floor(Math.min(120, Math.max(60, width / 12)));
    const maxSpeed = isMobile ? 0.25 : 0.35;
    const linkDistance = isMobile ? 
      Math.min(100, Math.max(60, width / 12)) : 
      Math.min(160, Math.max(90, width / 8));

    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * maxSpeed,
        vy: (Math.random() - 0.5) * maxSpeed,
        r: isMobile ? Math.random() * 1.2 + 0.4 : Math.random() * 1.8 + 0.6,
        c: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let running = true;
    let frameCount = 0;

    function draw() {
      if (!running) return;
      
      if (isMobile && frameCount % 2 !== 0) {
        frameCount++;
        requestAnimationFrame(draw);
        return;
      }
      frameCount++;

      ctx.clearRect(0, 0, width, height);

      const trailOpacity = isMobile ? 0.25 : 0.35;
      ctx.fillStyle = `rgba(10,11,16,${trailOpacity})`;
      ctx.fillRect(0, 0, width, height);

      if (!isMobile) {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const a = particles[i];
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const d2 = dx * dx + dy * dy;
            const dist = Math.sqrt(d2);
            if (dist < linkDistance) {
              const alpha = 1 - dist / linkDistance;
              ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.25})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.shadowColor = p.c;
        ctx.shadowBlur = isMobile ? 6 : 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;
      }

      requestAnimationFrame(draw);
    }

    let rafId = requestAnimationFrame(draw);

    function resize() {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = Math.floor(width * DPR);
      canvas.height = Math.floor(height * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      
      const newParticleCount = isMobile ? 
        Math.floor(Math.min(40, Math.max(20, width / 20))) : 
        Math.floor(Math.min(120, Math.max(60, width / 12)));
      
      while (particles.length > newParticleCount) {
        particles.pop();
      }
      while (particles.length < newParticleCount) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * maxSpeed,
          vy: (Math.random() - 0.5) * maxSpeed,
          r: isMobile ? Math.random() * 1.2 + 0.4 : Math.random() * 1.8 + 0.6,
          c: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    }

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else {
        if (!running) {
          running = true;
          rafId = requestAnimationFrame(draw);
        }
      }
    });

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} id="hero-canvas" aria-hidden="true"></canvas>
      
      <div className="radar" aria-hidden="true">
        <div className="radar-inner"></div>
      </div>
      
      <div className="hud-icons" aria-hidden="true">
        <div className="hex h1"></div>
        <div className="hex h2"></div>
        <div className="reticle r1"></div>
        <div className="reticle r2"></div>
      </div>
      
      <div className="hero-content">
        <h1 className="glow-xl">Shinjan Verma</h1>
        <p className="subtitle">Frontend Developer | React JS Enthusiast</p>
        <button className="btn-primary pulse" onClick={scrollToProjects}>
          View My Work
        </button>
      </div>
    </section>
  );
};

export default Hero;
