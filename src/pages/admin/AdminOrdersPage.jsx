import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import AdminShell from '../../components/admin/AdminShell';

const AdminOrdersPage = () => {
  const { admin } = useApp();
  const orders = admin.getOrders();
  const [tracking, setTracking] = useState({});

  return (
    <AdminShell title="Manage Orders" subtitle="Track orders, add tracking IDs, and update delivery status.">
      <div className="admin-list">
        {orders.map((o)=><div key={o.id} className="card admin-row-card"><p><strong>{o.orderNumber}</strong> - {o.status}</p><p>Customer: {o.shipping?.fullName || 'Guest'}</p><input placeholder="Tracking Number" value={tracking[o.id]||''} onChange={(e)=>setTracking({...tracking,[o.id]:e.target.value})} /><div className="row">{['Processing','Shipped','Delivered','Cancelled'].map((s)=><button key={s} onClick={()=>admin.updateOrderStatus(o.id,s,tracking[o.id]||'')}>{s}</button>)}</div></div>)}
      </div>
    </AdminShell>
  );
};

export default AdminOrdersPage;
