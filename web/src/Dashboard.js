import React from 'react';

function Dashboard({ setToken }) {
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    setToken(null);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard</h1>
      <h3>Welcome, {user ? user.username : 'User'}!</h3>
      <p>Role: {user ? user.role : 'Guest'}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;