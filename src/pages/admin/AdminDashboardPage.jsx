import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import AdminShell from '../../components/admin/AdminShell';

const AdminDashboardPage = () => {
  const { admin, currentAdmin } = useApp();
  const stats = admin.getStats();

  return (
    <AdminShell title="Admin Dashboard" subtitle={`Welcome, ${currentAdmin?.fullName || 'Admin'}`}>
      <div className="admin-stats">
        <div className="admin-stat-card"><p>Products</p><strong>{stats.totalProducts}</strong></div>
        <div className="admin-stat-card"><p>Orders</p><strong>{stats.totalOrders}</strong></div>
        <div className="admin-stat-card"><p>Revenue</p><strong>${stats.totalRevenue.toFixed(2)}</strong></div>
        <div className="admin-stat-card"><p>Users</p><strong>{stats.totalUsers}</strong></div>
      </div>
      <div className="admin-quick-links">
        <Link to="/admin/products" className="admin-link-btn">Open Product Manager</Link>
        <Link to="/admin/orders" className="admin-link-btn">Open Order Manager</Link>
        <Link to="/admin/users" className="admin-link-btn">Open User Manager</Link>
      </div>
    </AdminShell>
  );
};

export default AdminDashboardPage;
