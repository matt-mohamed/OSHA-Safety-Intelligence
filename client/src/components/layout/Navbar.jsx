import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { doSignOut } from '../../firebase/authFunctions.js';

function Navbar() {
  const { user, loading } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">OSHA Safety Intelligence</Link>
      <div className="nav-links">
        <Link to="/search">Search</Link>

        {!loading && user && (
          <>
            <Link to="/account">Account</Link>
            <button type="button" onClick={doSignOut}>Sign out</button>
          </>
        )}

        {!loading && !user && (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/signup">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;