import { useAuth } from '../hooks/useAuth.js';

function AccountPage() {
  const { user } = useAuth();

  return (
    <div>
      <h1>My Account</h1>
      <p>Signed in as <strong>{user.email}</strong></p>
      <p>Email verified: {user.emailVerified ? 'Yes' : 'No'}</p>
      <p>User ID: {user.uid}</p>
    </div>
  );
}

export default AccountPage;