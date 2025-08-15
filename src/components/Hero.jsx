import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
  return (
    <div className="container py-5" style={{ backgroundColor: 'var(--card-bg)', borderRadius: '1rem' }}>
  <div className="row align-items-center">
    <div className="col-md-6 text-center text-md-start">
      <h1 className="display-4" style={{ color: 'var(--text)' }}>Stay Focused. Study Smart.</h1>
      <p className="lead" style={{ color: 'var(--text)' }}>
  Use the Pomodoro technique to increase your productivity
</p>
      <Link className="btn btn-lg mt-3" style={{ backgroundColor: 'var(--accent)', color: 'white' }} to="/dashboard">
        Start Your Session
      </Link>
    </div>
    <div className="col-md-6 text-center">
      <img src="https://images.unsplash.com/photo-1531256379416-9f000e90aacc?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="img-fluid rounded" alt="Study Hero" />
    </div>
  </div>
</div>
  );
}

export default Hero;