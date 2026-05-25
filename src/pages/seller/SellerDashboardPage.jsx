import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const SellerDashboardPage = () => {
  const { seller, currentSeller } = useApp();
  const stats = seller.getStats();

  return <section><h2>Seller Dashboard</h2><p>Shop: {currentSeller?.shopName} ({currentSeller?.approvalStatus})</p><div className="grid4"><div className="card">Products: {stats.totalProducts}</div><div className="card">Orders: {stats.totalOrders}</div><div className="card">Revenue: ${stats.totalRevenue.toFixed(2)}</div><div className="card">Pending: {stats.pendingOrders}</div></div><div className="row"><Link to="/seller/products">Manage Products</Link><Link to="/seller/orders">Manage Orders</Link><Link to="/seller/analytics">Analytics</Link></div></section>;
};

export default SellerDashboardPage;
