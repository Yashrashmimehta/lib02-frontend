import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/register', form);
      login({ name: res.data.name, role: res.data.role }, res.data.token);
      navigate('/books');
    } catch {
      setError('Registration failed. Email may already be in use.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=DM+Sans:wght@400;500&display=swap');
        .auth-page {
          min-height: 100vh;
          background: #0f0f1a;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Sans', sans-serif;
          padding: 24px;
        }
        .auth-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 20px;
          padding: 44px 40px;
          width: 100%;
          max-width: 400px;
        }
        .auth-card h1 {
          font-family: 'Playfair Display', serif;
          font-size: 30px;
          color: #fff;
          margin: 0 0 6px;
        }
        .auth-card p {
          font-size: 14px;
          color: rgba(255,255,255,0.35);
          margin: 0 0 32px;
        }
        .auth-field { margin-bottom: 16px; }
        .auth-field label {
          display: block;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: rgba(255,255,255,0.4);
          margin-bottom: 8px;
        }
        .auth-field input {
          width: 100%;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          padding: 12px 16px;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 0.18s;
          box-sizing: border-box;
        }
        .auth-field input:focus {
          border-color: rgba(124,106,245,0.5);
          background: rgba(124,106,245,0.05);
        }
        .auth-field input::placeholder { color: rgba(255,255,255,0.2); }
        .auth-error {
          background: rgba(224,92,92,0.1);
          border: 1px solid rgba(224,92,92,0.2);
          color: #ff8080;
          border-radius: 8px;
          padding: 10px 14px;
          font-size: 13px;
          margin-bottom: 18px;
        }
        .btn-auth {
          width: 100%;
          background: #7c6af5;
          color: #fff;
          border: none;
          padding: 13px;
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          margin-top: 6px;
          transition: background 0.18s;
        }
        .btn-auth:hover { background: #6b59e3; }
        .btn-auth:disabled { opacity: 0.5; cursor: not-allowed; }
        .auth-footer {
          text-align: center;
          margin-top: 24px;
          font-size: 14px;
          color: rgba(255,255,255,0.35);
        }
        .auth-footer a {
          color: #a99ff9;
          text-decoration: none;
          font-weight: 500;
        }
        .auth-footer a:hover { color: #fff; }
      `}</style>
      <div className="auth-page">
        <div className="auth-card">
          <h1>Create account</h1>
          <p>Join the library and start borrowing</p>
          {error && <div className="auth-error">{error}</div>}
          <div className="auth-field">
            <label>Full Name</label>
            <input placeholder="Your name" value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="auth-field">
            <label>Email</label>
            <input placeholder="you@example.com" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="auth-field">
            <label>Password</label>
            <input type="password" placeholder="Min 6 characters" value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
          </div>
          <button className="btn-auth" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </button>
          <div className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </>
  );
}