import React, { useState } from 'react';

const AboutPage = () => {
  const [showNumber, setShowNumber] = useState(false);

  return (
    <div className="about-page">
      <div className="section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2>Meet the Developer</h2>
        <p>The mind behind the Villa Rental Management System</p>
      </div>

      <div className="card" style={{ maxWidth: '800px', margin: '0 auto', overflow: 'hidden' }}>
        <div style={{ 
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', 
          height: '150px' 
        }}></div>
        <div className="card-body" style={{ position: 'relative', paddingTop: '60px', textAlign: 'center' }}>
          <div style={{
            position: 'absolute',
            top: '-60px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            border: '5px solid var(--white)',
            background: 'var(--gray-200)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
          }}>
            👤
          </div>
          
          <h2 style={{ fontSize: '2rem', color: 'var(--gray-900)', marginBottom: '0.5rem' }}>Shivam Jawanjal</h2>
          <p style={{ color: 'var(--primary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1.5rem' }}>Full Stack Developer</p>
          
          <div style={{ maxWidth: '600px', margin: '0 auto', lineHeight: '1.8', color: 'var(--gray-700)' }}>
            <p>
              Hi! I'm Shivam, a passionate developer dedicated to building modern, efficient, and user-centric web applications. 
              I specialize in the MERN stack (MongoDB, Express, React, Node.js) and enjoy creating seamless digital experiences 
              that solve real-world problems.
            </p>
            <p style={{ marginTop: '1rem' }}>
              This Villa Rental Management System was designed to simplify property management for owners while providing 
              a premium booking experience for guests. My goal is to combine robust functionality with elegant design 
              to make software that is both powerful and easy to use.
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', 
            gap: '1rem', 
            marginTop: '2.5rem',
            padding: '1.5rem',
            background: 'var(--gray-50)',
            borderRadius: 'var(--radius)'
          }}>
            <div className="skill-item">
              <strong style={{ display: 'block', color: 'var(--primary)' }}>Frontend</strong>
              <small>React, Javascript, CSS3</small>
            </div>
            <div className="skill-item">
              <strong style={{ display: 'block', color: 'var(--primary)' }}>Backend</strong>
              <small>Node.js, Express, JWT</small>
            </div>
            <div className="skill-item">
              <strong style={{ display: 'block', color: 'var(--primary)' }}>Database</strong>
              <small>MongoDB, Mongoose</small>
            </div>
            <div className="skill-item">
              <strong style={{ display: 'block', color: 'var(--primary)' }}>Tools</strong>
              <small>Git, REST APIs, Nodemailer</small>
            </div>
          </div>

          <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <button 
              className="btn btn-primary" 
              onClick={() => setShowNumber(!showNumber)}
            >
              {showNumber ? '📞 +91 9022988749' : 'Contact Me'}
            </button>
            <button className="btn btn-outline" onClick={() => window.open('https://github.com/shivamjawanjal', '_blank')}>View GitHub</button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '4rem', textAlign: 'center' }}>
        <h3>Interested in working together?</h3>
        <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>I'm always open to discussing new projects and opportunities.</p>
        <a href="mailto:shivamjpatil2007@gmail.com" className="btn btn-lg btn-success">Get In Touch</a>
      </div>
    </div>
  );
};

export default AboutPage;
