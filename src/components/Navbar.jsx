import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useRole } from '../context/RoleContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { HiHeart, HiMenu, HiX, HiLogout, HiUser } from 'react-icons/hi';

export default function Navbar() {
  const { role, toggleRole } = useRole();
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const isActive = (p) => location.pathname === p ? 'active' : '';
  const isAdmin = user?.role === 'admin';

  const handleLogout = () => {
    setShowUserMenu(false);
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar" id="main-navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">
          <span className="navbar-brand-icon"><HiHeart /></span>
          MindfulU
        </Link>

        <div className={`navbar-nav ${open ? 'open' : ''}`}>
          <Link to="/" className={`navbar-link ${isActive('/')}`} onClick={() => setOpen(false)}>Home</Link>
          <Link to="/resources" className={`navbar-link ${isActive('/resources')}`} onClick={() => setOpen(false)}>Resources</Link>
          <Link to="/sessions" className={`navbar-link ${isActive('/sessions')}`} onClick={() => setOpen(false)}>
            {isAdmin ? 'Manage Sessions' : 'Therapy Sessions'}
          </Link>
          <Link to="/groups" className={`navbar-link ${isActive('/groups')}`} onClick={() => setOpen(false)}>Support Groups</Link>
          {isAdmin && (
            <Link to="/admin" className={`navbar-link ${isActive('/admin')}`} onClick={() => setOpen(false)}>
              Dashboard
            </Link>
          )}
        </div>

        <div className="navbar-actions">
          {/* User menu */}
          <div className="user-menu-wrapper">
            <button
              className="user-menu-btn"
              onClick={() => setShowUserMenu(!showUserMenu)}
              id="user-menu-btn"
            >
              <div className="user-avatar">
                {user?.name ? user.name.charAt(0).toUpperCase() : <HiUser />}
              </div>
              <span className="user-name">{user?.name || 'User'}</span>
            </button>
            {showUserMenu && (
              <>
                <div className="user-menu-backdrop" onClick={() => setShowUserMenu(false)} />
                <div className="user-menu-dropdown" id="user-dropdown">
                  <div className="user-menu-header">
                    <div className="user-menu-avatar">
                      {user?.name ? user.name.charAt(0).toUpperCase() : '?'}
                    </div>
                    <div>
                      <div className="user-menu-name">{user?.name}</div>
                      <div className="user-menu-email">{user?.email}</div>
                    </div>
                  </div>
                  <div className="user-menu-divider" />
                  <div className="user-menu-role">
                    <span className={`role-badge ${user?.role}`}>
                      <span className={`role-dot ${user?.role}`}></span>
                      {user?.role === 'admin' ? 'Admin' : 'Student'}
                    </span>
                  </div>
                  <div className="user-menu-divider" />
                  <button className="user-menu-item logout" onClick={handleLogout} id="logout-btn">
                    <HiLogout /> Sign Out
                  </button>
                </div>
              </>
            )}
          </div>
          <button className="navbar-toggle" onClick={() => setOpen(!open)} aria-label="Menu" id="mobile-menu-btn">
            {open ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>
    </nav>
  );
}
