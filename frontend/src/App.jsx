import { useState, useEffect } from 'react';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // CRITICAL FOR TEACHING: Environment variables.
  // Locally, it talks to localhost. In production, it talks to the Render URL.
  // Vite uses "import.meta.env" for environment variables.
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:10000';

  useEffect(() => {
    // Fetch data from our Node.js backend
    fetch(`${API_URL}/api/greeting`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []); // Empty dependency array means this runs once when the component mounts

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h1>System Status</h1>
      
      {loading && <p>Loading data from backend...</p>}
      
      {error && (
        <div style={{ padding: '1rem', background: '#fee2e2', color: '#991b1b', borderRadius: '8px' }}>
          <p><strong>Error connecting to backend:</strong> {error}</p>
          <p>Make sure your backend is running and the URL is correct!</p>
        </div>
      )}
      
      {data && (
         <div style={{ background: '#f3f4f6', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
            <p><strong>Status:</strong> {data.success ? '🟢 Connected' : '🔴 Failed'}</p>
            <p><strong>Message:</strong> {data.message}</p>
            <p><strong>Server Time:</strong> {new Date(data.timestamp).toLocaleString()}</p>
         </div>
      )}
    </div>
  );
}

export default App;