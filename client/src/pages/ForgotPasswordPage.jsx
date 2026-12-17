import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { doPasswordReset } from '../firebase/authFunctions.js';
import { getAuthErrorMessage } from '../firebase/authErrors.js';

function ForgotPasswordPage() {
  const { user } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  // Signed-in users don't need this page
  if (user) return <Navigate to="/account" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await doPasswordReset(email);
      setSent(true);
    } catch (err) {
      if (err.code === 'auth/user-not-found') {
        // Same message as success, so this page can't be used to check which emails have accounts
        setSent(true);
      } else {
        setError(getAuthErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div>
        <h1>Check your email</h1>
        <p>
          If an account exists for <strong>{email}</strong>, we sent a link to reset your
          password. It can take a few minutes, so check your spam folder too.
        </p>
        <p><Link to="/login">Back to log in</Link></p>
        <button type="button" onClick={() => setSent(false)}>
          Use a different email
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>Reset your password</h1>
      <p>Enter the email you signed up with and we'll send you a reset link.</p>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} autoComplete="email"
            onChange={(e) => setEmail(e.target.value)} required />
        </div>
        {error && <p role="alert" style={{ color: 'crimson' }}>{error}</p>}
        <button type="submit" disabled={submitting}>
          {submitting ? 'Sending...' : 'Send reset link'}
        </button>
      </form>
      <p><Link to="/login">Back to log in</Link></p>
    </div>
  );
}

export default ForgotPasswordPage;