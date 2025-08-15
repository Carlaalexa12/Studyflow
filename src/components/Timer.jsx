import React, { useState, useEffect, useRef } from 'react';

function Timer() {
  const DEFAULT_TIME = 25 * 60;
  const intervalRef = useRef(null);

  const [time, setTime] = useState(() => {
    const saved = localStorage.getItem('timerTime');
    return saved ? parseInt(saved) : DEFAULT_TIME;
  });

  const [isRunning, setIsRunning] = useState(() => {
    const saved = localStorage.getItem('timerRunning');
    return saved === 'true';
  });

  useEffect(() => {
    if (isRunning && time > 0) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  useEffect(() => {
    localStorage.setItem('timerTime', time);
    localStorage.setItem('timerRunning', isRunning);
  }, [time, isRunning]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setTime(DEFAULT_TIME);
    setIsRunning(false);
  };

  const formatTime = (seconds) => {
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <div className="card mb-3" style={{ backgroundColor: 'var(--card-bg)' }}>
      <div className="card-body text-center">
        <h4 className="card-title">⏱️ Pomodoro Timer</h4>
        <h1 style={{ fontSize: '4rem' }}>{formatTime(time)}</h1>
        <div className="d-flex justify-content-center gap-2 mt-3">
          <button className="btn btn-primary" onClick={toggleTimer}>
            {isRunning ? 'Pause' : 'Start'}
          </button>
          <button className="btn btn-outline-secondary" onClick={resetTimer}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default Timer;
