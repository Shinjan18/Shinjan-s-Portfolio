import React from 'react';
import './Experience.css';
import './glow-small.css';

const Experience = () => {
  const timelineData = [
    {
      id: 1,
      title: 'Vellore Institute of Technology, Bhopal (2019 – 2024)',
      description: 'Integrated M.Tech. in CSE (AI & ML) – CGPA: 8.23'
    },
    {
      id: 2,
      title: 'Omdena – Student Collaborator (Feb 2023 – Apr 2023)',
      description: 'Monitored water quality in Bhopal using satellite imagery and GIS techniques. Collected data for Motia Lake and built a dashboard for Manit Lake using Tableau.'
    }
  ];

  return (
    <section id="timeline" className="section">
      <div className="container">
        <h2 className="section-title">Experience & Education</h2>
        <div className="timeline">
          {timelineData.map((item) => (
            <div key={item.id} className="timeline-item reveal">
              <div className="timeline-dot"></div>
              <div className="timeline-card glow-small">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
