import { useNavigate, Navigate } from 'react-router-dom';

const Login = ({ setIsAuthenticated, isAuthenticated }) => {
  const navigate = useNavigate();

  if (isAuthenticated) return <Navigate to="/dashboard" />;

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulation: Any credentials work for this demo
    setIsAuthenticated(true);
    navigate('/dashboard'); 
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Username: </label>
          <input type="text" required />
        </div>
        <br />
        <div>
          <label>Password: </label>
          <input type="password" required />
        </div>
        <br />
        <button type="submit">Log In</button>
      </form>
    </div>
  );
};

export default Login;
