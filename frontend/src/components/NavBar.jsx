import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function NavBar() {
  const { user, role, logout } = useAuth();

  return (
    <header className="topbar">
      <Link className="brand" to={user ? '/book' : '/'}>
        <span className="brand-mark">M</span>
        <span>MediSlot</span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        {user ? (
          <>
            <Link to="/book">Book appointment</Link>
            <Link to="/my-appointments">My appointments</Link>
            {role === 'doctor' && <Link to="/doctor">Doctor panel</Link>}
            <span className="nav-user">{user.name}</span>
            <button className="link-button" type="button" onClick={logout}>Sign out</button>
          </>
        ) : (
          <Link to="/">Patient sign in</Link>
        )}
      </nav>
    </header>
  );
}

export default NavBar;
