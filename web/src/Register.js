import React, { useState } from 'react';

function Register() {
  const [formData, setFormData] = useState({ username: '', email: '', passwordHash: '' });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Registration Successful! You can now login.');
      } else {
        alert('Error registering. Username may be taken.');
      }
    } catch (error) {
      alert('Backend not connected.');
    }
  };

  return (
    <form onSubmit={handleRegister}>
      <h3>Register</h3>
      <input placeholder="Username" onChange={e => setFormData({...formData, username: e.target.value})} />
      <input type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
      <input type="password" placeholder="Password" onChange={e => setFormData({...formData, passwordHash: e.target.value})} />
      <button type="submit">Sign Up</button>
    </form>
  );
}

export default Register;