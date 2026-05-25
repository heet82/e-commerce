import { Link, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const OrderSuccessPage = () => {
  const { id } = useParams();
  const { orders } = useApp();
  const order = orders.find((o) => o.id === id);
  if (!order) return <div>Order not found</div>;

  return <section>
    <h1>Order Placed Successfully</h1>
    <p>Order Number: {order.orderNumber}</p>
    <p>Tracking ID: {order.trackingId}</p>
    <p>Payment Status: Confirmed</p>
    <p>Estimated Shipping Date: {new Date(Date.now()+3*86400000).toDateString()}</p>
    <Link to="/">Continue Shopping</Link>
  </section>;
};

export default OrderSuccessPage;
