import React from 'react';

function Footer() {
  return (
    <footer className="mt-5 py-4" style={{ backgroundColor: 'var(--text)', color: 'white' }}>
      <div className="container text-center">
        <blockquote className="blockquote mb-2" style={{ fontStyle: 'italic', fontSize: '1rem' }}>
          “Success doesn’t come from what you do occasionally. It comes from what you do consistently.” – Marie Forleo
        </blockquote>
        <p style={{ fontSize: '0.85rem' }}>© {new Date().getFullYear()} Made with ❤️ for learning</p>
      </div>
    </footer>
  );
}

export default Footer;
