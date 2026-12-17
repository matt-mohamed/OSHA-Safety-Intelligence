import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { doSignInWithEmailAndPassword } from '../firebase/authFunctions.js';
import { getAuthErrorMessage } from '../firebase/authErrors.js';
import GoogleSignInButton from '../components/auth/GoogleSignInButton.jsx';

function LoginPage() {
  const { user } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Where ProtectedRoute was trying to send them, or /account by default
  const from = location.state?.from?.pathname || '/account';

  // Already signed in (or just signed in): leave the login page
  if (user) return <Navigate to={from} replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await doSignInWithEmailAndPassword(email, password);
      // AuthProvider sees the new user, this page re-renders, and the check above redirects
    } catch (err) {
      setError(getAuthErrorMessage(err));
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Log in</h1>
        <p className="auth-subtitle">Welcome back to OSHA Safety Intelligence</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete="current-password" value={password}
              onChange={(e) => setPassword(e.target.value)} required />
            <p>
             <Link to="/forgot-password" state={{ email }}>Forgot password?</Link>
            </p>
          </div>

          {error && <p role="alert" className="auth-error">{error}</p>}

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <div className="auth-divider">or</div>
        <GoogleSignInButton label="Log in with Google" />

        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;