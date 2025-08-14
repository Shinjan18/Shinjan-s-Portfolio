import React from 'react';
import './Projects.css';
import './glow-small.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Food Delivery Website (Frontend)',
      stack: 'HTML, CSS, JavaScript',
      description: 'Developed a modern food delivery homepage with responsive hero section, animations, and interactive UI.',
      github: 'https://github.com/Shinjan18/Food-Delivery-Website-Frontend',
      liveDemo: 'https://shinjan18.github.io/Food-Delivery-Website-Frontend/',
      thumbnail: 'food'
    },
    {
      id: 2,
      title: 'Weather Web App',
      stack: 'HTML, CSS, JavaScript, OpenWeatherMap API',
      description: 'Responsive weather app fetching real-time data with dynamic icons, temperature, humidity, and wind details.',
      github: 'https://github.com/Shinjan18/Weather-Website',
      liveDemo: 'https://shinjan18.github.io/Weather-Website/',
      thumbnail: 'weather'
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="grid projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card reveal">
              <div className={`thumb thumb-${project.thumbnail}`}></div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p className="stack">{project.stack}</p>
                <p className="desc">{project.description}</p>
                <div className="actions">
                  <a className="btn ghost" target="_blank" rel="noreferrer" href={project.github}>
                    GitHub
                  </a>
                  <a className="btn primary" target="_blank" rel="noreferrer" href={project.liveDemo}>
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
