import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Login from './Login';
import Dashboard from './Dashboard';

function Main() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div>
      <nav style={{ padding: '1rem', background: '#f4f4f4', display: 'flex', gap: '15px' }}>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        {isAuthenticated && <button onClick={() => setIsAuthenticated(false)}>Logout</button>}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route 
          path="/login" 
          element={<Login setIsAuthenticated={setIsAuthenticated} isAuthenticated={isAuthenticated} />} 
        />
        <Route 
          path="/dashboard" 
          element={<Dashboard isAuthenticated={isAuthenticated} />} 
        />
      </Routes>
    </div>
  );
}

export default Main;
