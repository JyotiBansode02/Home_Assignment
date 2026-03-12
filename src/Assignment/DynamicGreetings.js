import React from 'react';

const Greeting = () => {
  const currentHour = new Date().getHours();
  let message = "";

  if (currentHour < 12) {
    message = "Good Morning";
  } else if (currentHour >= 12 && currentHour < 18) {
    message = "Good Afternoon";
  } else {
    message = "Good Evening";
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '20px', fontFamily: 'Arial' }}>
      <h1>{message}!</h1>
      <p>It is currently {new Date().toLocaleTimeString()}.</p>
    </div>
  );
};

export default Greeting;
