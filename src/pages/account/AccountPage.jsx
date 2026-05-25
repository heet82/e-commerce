import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const AccountPage = () => {
  const { currentUser, orders, auth } = useApp();
  const myOrders = orders.filter((o) => o.userId === currentUser?.id);

  return <section>
    <h2>My Account</h2>
    <div className="row"><NavLink to="/account">Profile</NavLink><NavLink to="/wishlist">Wishlist</NavLink></div>
    <p>Name: {currentUser?.fullName}</p><p>Email: {currentUser?.email}</p><p>Phone: {currentUser?.phone}</p>
    <h3>Order History</h3>
    {myOrders.map((o)=><div key={o.id}><strong>{o.orderNumber}</strong> - {o.status}</div>)}
    <button onClick={auth.logout}>Logout</button>
    <p><Link to="/">Continue shopping</Link></p>
  </section>;
};

export default AccountPage;
