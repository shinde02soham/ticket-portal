
import React, { useState } from 'react';
import './Login.css';

function Login({ username, setUsername, password, setPassword, login }) {

  const [selectedRole, setSelectedRole] = useState('Employee');

  return (
    <div className="login-page">

      <div className="login-left">
        <div className="logo">🎧</div>

        <h1>Employee Support</h1>
        <h1>Ticket Management System</h1>

        <p>Get Support. Resolve Faster.</p>
        <div className="red-line"></div>
      </div>

      <div className="login-right">
        <div className="login-card">

          <div className="login-icon">🎧</div>

          <h2>Welcome Back!</h2>
          <p className="login-subtitle">Login to your account</p>

          <div className="role-options">
            {['Employee', 'Agent', 'Admin'].map(role => (
              <button
                type="button"
                key={role}
                className={selectedRole === role ? 'active-role' : ''}
                onClick={() => setSelectedRole(role)}
              >
                {role}
              </button>
            ))}
          </div>

          <form onSubmit={login}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />

            <button type="submit" className="login-btn">
              Login →
            </button>
          </form>

          <p className="login-footer">
            Employee Support Management System
          </p>

        </div>
      </div>

    </div>
  );
}

export default Login;
