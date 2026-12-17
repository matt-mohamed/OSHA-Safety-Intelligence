import { useState } from 'react';
import { doSocialSignIn } from '../../firebase/authFunctions.js';
import { getAuthErrorMessage } from '../../firebase/authErrors.js';

function GoogleSignInButton({ label = 'Continue with Google' }) {
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleClick() {
    setError('');
    setSubmitting(true);
    try {
      await doSocialSignIn();
      // AuthProvider picks up the new user and the page redirects on its own
    } catch (err) {
      setError(getAuthErrorMessage(err));
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-form">
      <button type="button" className="btn btn-google" onClick={handleClick} disabled={submitting}>
        {submitting ? 'Opening Google...' : label}
      </button>
      {error && <p role="alert" className="auth-error">{error}</p>}
    </div>
  );
}

export default GoogleSignInButton;