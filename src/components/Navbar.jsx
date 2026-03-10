import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCpu, FiUser, FiLogOut, FiSettings, FiMenu, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/features', label: 'Features' },
    { to: '/monitor', label: 'Monitor' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/journal', label: 'Journal' },
    { to: '/assessment', label: 'Assessment' },
  ];

  const handleLogout = () => {
    logoutUser();
    navigate('/');
    setDropOpen(false);
  };

  return (
    <nav className="mm-navbar">
      <div className="container h-100 d-flex align-items-center justify-content-between">
        {/* Logo */}
        <Link to="/" className="mm-logo text-decoration-none d-flex align-items-center gap-2">
          <FiCpu size={22} style={{ color: 'var(--primary)' }} />
          MENTALMASS
        </Link>

        {/* Desktop Links */}
        <div className="d-none d-lg-flex align-items-center gap-1">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `mm-nav-link${isActive ? ' active' : ''}`}>
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Auth */}
        <div className="d-none d-lg-flex align-items-center gap-2">
          {user ? (
            <div className="position-relative">
              <button className="btn-mm-outline d-flex align-items-center gap-2" onClick={() => setDropOpen(!dropOpen)}>
                <FiUser size={15} /> {user.name || 'Profile'}
              </button>
              <AnimatePresence>
                {dropOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="position-absolute end-0 mt-2 bg-white rounded-3 shadow p-2"
                    style={{ minWidth: 180, zIndex: 999, border: '1px solid rgba(91,110,232,0.1)' }}
                  >
                    <Link to="/profile" className="d-flex align-items-center gap-2 px-3 py-2 text-decoration-none rounded-2" style={{ color: 'var(--text-mid)', fontSize: '0.9rem' }} onClick={() => setDropOpen(false)}>
                      <FiUser size={15} /> Profile
                    </Link>
                    <Link to="/settings" className="d-flex align-items-center gap-2 px-3 py-2 text-decoration-none rounded-2" style={{ color: 'var(--text-mid)', fontSize: '0.9rem' }} onClick={() => setDropOpen(false)}>
                      <FiSettings size={15} /> Settings
                    </Link>
                    <hr className="my-1" />
                    <button className="d-flex align-items-center gap-2 px-3 py-2 w-100 border-0 bg-transparent rounded-2" style={{ color: '#EF4444', fontSize: '0.9rem', cursor: 'pointer' }} onClick={handleLogout}>
                      <FiLogOut size={15} /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-mm-outline">Login</Link>
              <Link to="/signup" className="btn-mm-primary">Signup</Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button className="d-lg-none border-0 bg-transparent" style={{ color: 'var(--text-dark)', fontSize: '1.4rem' }} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)' }}
          >
            <div className="container py-3 d-flex flex-column gap-1">
              {links.map(l => (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `mm-nav-link${isActive ? ' active' : ''}`} onClick={() => setMenuOpen(false)}>
                  {l.label}
                </NavLink>
              ))}
              <hr />
              {user ? (
                <button className="btn-mm-outline" onClick={handleLogout}>Logout</button>
              ) : (
                <div className="d-flex gap-2">
                  <Link to="/login" className="btn-mm-outline" onClick={() => setMenuOpen(false)}>Login</Link>
                  <Link to="/signup" className="btn-mm-primary" onClick={() => setMenuOpen(false)}>Signup</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
