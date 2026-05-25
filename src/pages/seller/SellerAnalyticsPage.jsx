import { useApp } from '../../context/AppContext';

const SellerAnalyticsPage = () => {
  const { seller } = useApp();
  const stats = seller.getStats();
  return <section><h2>Analytics</h2><div className="grid4"><div className="card">Total Revenue ${stats.totalRevenue.toFixed(2)}</div><div className="card">Total Orders {stats.totalOrders}</div><div className="card">Total Products {stats.totalProducts}</div><div className="card">Pending {stats.pendingOrders}</div></div><p>Download reports button (simulated).</p></section>;
};

export default SellerAnalyticsPage;
