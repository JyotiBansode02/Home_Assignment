import { Navigate } from 'react-router-dom';

const Dashboard = ({ isAuthenticated }) => {
  // Guard clause: Redirect if not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login"/>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>User Dashboard</h1>
      <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
        <h3>Secure Data Panel</h3>
        <p>User Status: Active</p>
        <p>Recent Activity: Logged in via React Router Security.</p>
      </div>
    </div>
  );
};

export default Dashboard;
