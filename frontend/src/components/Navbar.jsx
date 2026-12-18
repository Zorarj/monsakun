import { Link, useNavigate } from 'react-router-dom';
import { getUser, logout } from '../services/api';

function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="navbar">
      <Link to="/kelas" className="logo">
        Monsakun<span>.</span>
      </Link>
      <div className="nav-right">
        {user && <Link to="/dashboard">Dashboard</Link>}
        {user && <span>Halo, {user.name}</span>}
        {user && (
          <button className="btn btn-outline" onClick={handleLogout}>
            Keluar
          </button>
        )}
      </div>
    </header>
  );
}
export default Navbar;