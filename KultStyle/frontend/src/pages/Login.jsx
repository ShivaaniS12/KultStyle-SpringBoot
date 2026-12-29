import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function Login({ onLogin }) {
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    api('/login', 'POST', Object.fromEntries(new FormData(e.target)))
      .then((user) => { onLogin(user); navigate('/home'); })
      .catch(() => setError('Invalid email or password'));
  };

  return (
    <section className="auth-section">
      <div className="shine-card">
        <div className="auth-box login-shine-box">
          <h2>Login</h2>
          <p>Welcome back to KultStyle.</p>
          {error && <p className="error-message">{error}</p>}
          <form onSubmit={submit}>
            <input type="email" name="email" placeholder="Email Address" required />{' '}
            <input type="password" name="password" placeholder="Password" required />{' '}
            <button type="submit">Login</button>
          </form>
          <p className="auth-link">New to KultStyle? <Link to="/register">Create Account</Link></p>
        </div>
      </div>
    </section>
  );
}
