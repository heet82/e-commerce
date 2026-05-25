import { Link, NavLink, Outlet } from 'react-router-dom';
import { FaShoppingCart, FaHeart, FaUser, FaArrowUp, FaWhatsapp, FaBars } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';

const Layout = () => {
  const { session, cart } = useApp();
  const [showTop, setShowTop] = useState(false);
  const [open, setOpen] = useState(false);
  const cartCount = cart.getItems().reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 200);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div>
      <header className="header">
        <Link to="/" className="logo">ShopSphere</Link>
        <button className="menu-btn" onClick={() => setOpen((v) => !v)}><FaBars /></button>
        <nav className={`nav ${open ? 'open' : ''}`}>
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/categories" onClick={() => setOpen(false)}>Categories</NavLink>
          <NavLink to="/search" onClick={() => setOpen(false)}>Search</NavLink>
          <NavLink to="/wishlist" onClick={() => setOpen(false)}><FaHeart /></NavLink>
          <NavLink to="/cart" className="cart-icon" onClick={() => setOpen(false)}><FaShoppingCart /> <span>{cartCount}</span></NavLink>
          {session?.role === 'admin' ? <NavLink to="/admin/dashboard" onClick={() => setOpen(false)}>Admin</NavLink> : <NavLink to={session?.role === 'client' ? '/account' : '/login'} onClick={() => setOpen(false)}><FaUser /></NavLink>}
        </nav>
      </header>

      <main className="container"><Outlet /></main>

      <footer className="footer">
        <p>Newsletter: Stay updated with our latest products.</p>
        <div className="footer-links">
          <a href="#">About</a><a href="#">Contact</a><a href="#">FAQ</a><a href="#">T&C</a><a href="#">Privacy</a>
        </div>
      </footer>

      <a className="wa-btn" href="https://wa.me/10000000000" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
      {showTop && <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><FaArrowUp /></button>}
    </div>
  );
};

export default Layout;
