import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../services/auth';

export default function Header() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="app-header">
      <nav>
        <Link to="/">Home</Link>
        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/register">Register</Link>}
        {user && <Link to="/account">Account</Link>}
        {user && (
          <button className="link-button" onClick={handleLogout}>
            Logout
          </button>
        )}
      </nav>
      {user && <div className="user-badge">{user.name || user.email}</div>}
    </header>
  );
}
