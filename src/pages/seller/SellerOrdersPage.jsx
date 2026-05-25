import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const SellerOrdersPage = () => {
  const { orders, seller } = useApp();
  const [tracking, setTracking] = useState({});

  return <section><h2>Seller Orders</h2>{orders.map((o)=><div key={o.id} className="card"><p>{o.orderNumber} - {o.status}</p><input placeholder="Tracking Number" value={tracking[o.id]||''} onChange={(e)=>setTracking({...tracking,[o.id]:e.target.value})} /><div className="row">{['Processing','Shipped','Delivered','Cancelled'].map((s)=><button key={s} onClick={()=>seller.updateOrderStatus(o.id,s,tracking[o.id]||'')}>{s}</button>)}</div></div>)}</section>;
};

export default SellerOrdersPage;
