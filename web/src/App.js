import React, { useState } from 'react';
import Register from './Register';
import Login from './Login';
import Dashboard from './Dashboard';

function App() {
  const [token, setToken] = useState(JSON.parse(localStorage.getItem('user')));

  if (!token) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Welcome to StudyNook</h1>
        <Register />
        <hr />
        <Login setToken={setToken} />
      </div>
    );
  }

  return <Dashboard setToken={setToken} />;
}

export default App;