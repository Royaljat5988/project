import "./Login.css"
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ProfileContext } from './App'; 

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setProfileData } = useContext(ProfileContext); 
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setProfileData({ email });
    navigate('/');
  };

  return (
    <div className="login-wrapper">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button type="submit">Log In</button>
          <div className="login-footer">
            Don't have an account? <Link to="/sign">Sign-up</Link>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Login;
