const Home = () => (
  <div style={{ padding: '20px' }}>
    <h1>Welcome to the Portal</h1>
    <p>This is a public home page. Please log in to see your private dashboard.</p>
    <button><a href="/login" style={{ textDecoration: 'none', color: 'black' }}>Go to Login</a></button>
  </div>
);

export default Home;
