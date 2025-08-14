import React, { useState, useEffect } from 'react';
import './Contact.css';
import './glow-small.css';

const Contact = () => {
  const [typingText, setTypingText] = useState('');
  const [typingIndex, setTypingIndex] = useState(0);
  const fullText = 'Contact Me...';

  useEffect(() => {
    const typingInterval = setInterval(() => {
      if (typingIndex < fullText.length) {
        setTypingText(fullText.slice(0, typingIndex + 1));
        setTypingIndex(typingIndex + 1);
      } else {
        // Reset typing effect after a delay
        setTimeout(() => {
          setTypingIndex(0);
          setTypingText('');
        }, 2000);
      }
    }, 120);

    return () => clearInterval(typingInterval);
  }, [typingIndex]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    
    window.location.href = `mailto:shinjanverma@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">
          <span className="typing">{typingText}<span className="cursor">_</span></span>
        </h2>
        <div className="contact-wrapper">
          <form onSubmit={handleSubmit} className="contact-form glow-small">
            <div className="form-row">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required />
            </div>
            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required />
            </div>
            <div className="form-row">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn-primary full">Send</button>
            <p className="form-note">This form opens your email client via mailto.</p>
          </form>
          
          <div className="contact-social">
            <a className="social-link" href="mailto:shinjanverma@gmail.com">Email</a>
            <a className="social-link" target="_blank" rel="noreferrer" href="https://github.com/Shinjan18">GitHub</a>
            <a className="social-link" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/shinjan-verma-062a6a1ba/">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
