import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const ADMIN_PASSWORD = 'Ragul@123';

export default function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('adminAuth', 'true');
      onLogin();
    } else {
      setError('Invalid password. Please try again.');
      setPassword('');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-icon">
          <ShieldCheck size={28} color="#fff" />
        </div>
        <h1 className="admin-login-title">Admin Access</h1>
        <p className="admin-login-subtitle">Enter admin password to continue</p>

        {error && <div className="admin-login-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            className="admin-input"
            placeholder="Enter password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            autoFocus
            style={{ marginBottom: 16, textAlign: 'center' }}
          />
          <button
            type="submit"
            className="admin-btn admin-btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <ShieldCheck size={18} />
            Access Admin Panel
          </button>
        </form>
      </div>
    </div>
  );
}
