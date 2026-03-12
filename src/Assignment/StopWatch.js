import React, { useState, useEffect } from 'react';

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => {
    setTime(0);
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
    setTime(0);
  };

  const handlePause = () => setIsRunning(false);
  const handleResume = () => setIsRunning(true);

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Elapsed Time: {time}s</h1>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center'}}>
        <button style={{color:'brown',fontSize:'20px',borderRadius:'3px'}} onClick={handleStart}>Start</button>
        <button style={{color:'brown',fontSize:'20px',borderRadius:'3px'}}  onClick={handlePause} disabled={!isRunning}>Pause</button>
        <button style={{color:'brown',fontSize:'20px',borderRadius:'3px'}}  onClick={handleResume} disabled={isRunning || time === 0}>Resume</button>
        <button style={{color:'brown',fontSize:'20px',borderRadius:'3px'}} onClick={handleStop}>Stop</button>
      </div>
    </div>
  );
};

export default Stopwatch;
