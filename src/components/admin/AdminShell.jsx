import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const AdminShell = ({ title, subtitle, children, actions = null }) => {
  const navigate = useNavigate();
  const { currentAdmin, auth } = useApp();

  const onLogout = () => {
    auth.logout();
    navigate('/admin/login');
  };

  return (
    <section className="admin-shell">
      <div className="admin-navbar">
        <div className="admin-profile">
          <p className="admin-profile-role">Admin Panel</p>
          <strong>{currentAdmin?.fullName || 'Administrator'}</strong>
          <p>{currentAdmin?.email || 'No email available'}</p>
        </div>
        <div className="admin-navbar-actions">
          <NavLink to="/admin/dashboard" className={({ isActive }) => `admin-mini-link${isActive ? ' active' : ''}`}>
            Dashboard
          </NavLink>
          <NavLink to="/" className="admin-mini-link">Store</NavLink>
          <button className="admin-logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </div>



      <nav className="admin-nav" aria-label="Admin sections">
        <NavLink to="/admin/dashboard" className={({ isActive }) => `admin-nav-item${isActive ? ' active' : ''}`}>
          Overview
        </NavLink>
        <NavLink to="/admin/products" className={({ isActive }) => `admin-nav-item${isActive ? ' active' : ''}`}>
          Manage Products
        </NavLink>
        <NavLink to="/admin/orders" className={({ isActive }) => `admin-nav-item${isActive ? ' active' : ''}`}>
          Manage Orders
        </NavLink>
        <NavLink to="/admin/users" className={({ isActive }) => `admin-nav-item${isActive ? ' active' : ''}`}>
          Manage Users
        </NavLink>
      </nav>

      <div className="admin-content">{children}</div>
    </section>
  );
};

export default AdminShell;
