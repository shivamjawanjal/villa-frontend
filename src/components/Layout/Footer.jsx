import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Villa Rental Management. All rights reserved.</p>
      <p style={{ fontSize: '0.8rem', marginTop: '5px', opacity: 0.8 }}>
        Developed with ❤️ by <a href="/about" style={{ color: 'white', textDecoration: 'underline' }}>Shivam Jawanjal</a>
      </p>
    </footer>
  );
};

export default Footer;
