import React, { useState } from 'react';

const LoginStatus = () => {
  // Boolean state variable to manage login status
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <div>
      {/* Short-circuiting: displays message only if isLoggedIn is true */}
      {isLoggedIn && <h1>You are logged in</h1>}
      
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Toggle Status
      </button>
    </div>
  );
};

export default LoginStatus;