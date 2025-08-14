import React from 'react';
import './Certifications.css';
import './glow-small.css';

const Certifications = () => {
  const certifications = [
    {
      id: 1,
      title: 'HTML, CSS, and JavaScript for Web Developers',
      institution: 'Johns Hopkins University',
      platform: 'Coursera',
      date: 'Oct 2020'
    }
  ];

  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <div className="grid certs-grid">
          {certifications.map((cert) => (
            <div key={cert.id} className="cert-card glow-small reveal">
              <p>
                {cert.title} – {cert.institution} ({cert.platform}, {cert.date})
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
