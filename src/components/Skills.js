import React from 'react';
import './Skills.css';
import './glow-small.css';

const Skills = () => {
  const technicalSkills = [
    { name: 'HTML', progress: 95 },
    { name: 'CSS', progress: 90 },
    { name: 'JavaScript', progress: 85 },
    { name: 'React JS', progress: 80 }
  ];

  const developerTools = [
    { name: 'Visual Studio Code', progress: 90 },
    { name: 'PyCharm', progress: 80 },
    { name: 'IntelliJ IDEA', progress: 75 },
    { name: 'Jupyter Notebook', progress: 85 },
    { name: 'Google Colab', progress: 80 }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        
        <h3 className="section-subtitle">Technical Skills</h3>
        <div className="grid skills-grid">
          {technicalSkills.map((skill, index) => (
            <div key={skill.name} className="skill-card glow-small reveal">
              <span className="label">{skill.name}</span>
              <div className="progress">
                <span style={{ '--p': skill.progress }}></span>
              </div>
            </div>
          ))}
        </div>

        <h3 className="section-subtitle tools">Developer Tools</h3>
        <div className="grid skills-grid">
          {developerTools.map((tool, index) => (
            <div key={tool.name} className="skill-card glow-small reveal">
              <span className="label">{tool.name}</span>
              <div className="progress">
                <span style={{ '--p': tool.progress }}></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
