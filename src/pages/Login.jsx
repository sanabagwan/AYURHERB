import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
  
    const trimmedEmail = email.trim().toLowerCase();
  
    if (trimmedEmail === 'admin@gmail.com' && password === 'admin') {
      alert("Welcome Admin!");
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }));
      navigate('/admin');
      return;
    }
  
    const storedUser = JSON.parse(localStorage.getItem(email));
    if (storedUser && storedUser.password === password) {
      alert(`Welcome ${storedUser.name}!`);
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'user', email: storedUser.email }));
      navigate('/');
    } else {
      alert('Invalid credentials. Please try again.');
    }
  };
  

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f4f6f8' }}>
      <form onSubmit={handleLogin} style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', display: 'flex', flexDirection: 'column', gap: '15px', width: '300px' }}>
        <h2 style={{ textAlign: 'center', color: '#333' }}>Login</h2>

        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px' }} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px' }} />

        <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
          Login
        </button>

        <p style={{ textAlign: 'center', margin: 0 }}>
          Don’t have an account?{' '}
          <Link to="/signup" style={{ color: '#007bff', textDecoration: 'none', fontWeight: 'bold', padding: '4px 8px', border: '1px solid #007bff', borderRadius: '4px', marginLeft: '5px' }}>
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
