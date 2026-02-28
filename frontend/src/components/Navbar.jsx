import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { name, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">🏠</span>
        <span className="navbar-title">HostelCare</span>
      </div>

      <div className="navbar-links">
        {role === 'STUDENT' && (
          <>
            <Link to="/student/dashboard">Dashboard</Link>
            <Link to="/student/raise">Raise Complaint</Link>
            <Link to="/student/complaints">My Complaints</Link>
          </>
        )}
        {role === 'WARDEN' && (
          <>
            <Link to="/warden/dashboard">Dashboard</Link>
            <Link to="/warden/complaints">All Complaints</Link>
          </>
        )}
      </div>

      <div className="navbar-right">
        <span className="navbar-name">👤 {name}</span>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;