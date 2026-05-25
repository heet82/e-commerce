import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';

const CartPage = () => {
  const navigate = useNavigate();
  const { products, cart, coupons } = useApp();
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const items = cart.getItems().map((item) => ({ ...item, product: products.find((p) => p.id === item.productId) })).filter((x)=>x.product);

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.product.price * i.qty, 0), [items]);
  const tax = subtotal * 0.1;
  const shipping = subtotal > 50 ? 0 : 8;
  const total = subtotal + tax + shipping - subtotal * (discount / 100);

  return <section className="cart-page">
    <h2>Shopping Cart</h2>
    <div className="cart-layout">
      <div className="cart-items">
        {items.length === 0 && <p>Your cart is empty.</p>}
        {items.map((i)=>(
          <div key={i.id} className="cart-row">
            <img src={i.product.images[0]} alt={i.product.name} />
            <div className="cart-info">
              <p className="cart-name">{i.product.name}</p>
              <p className="cart-price">${i.product.price}</p>
            </div>
            <div className="cart-qty">
              <button onClick={()=>cart.updateQty(i.id,i.qty-1)}>-</button>
              <span>{i.qty}</span>
              <button onClick={()=>cart.updateQty(i.id,i.qty+1)}>+</button>
            </div>
            <button className="cart-remove" onClick={()=>cart.remove(i.id)}>Remove</button>
          </div>
        ))}
      </div>

      <div className="summary">
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <p>Tax: ${tax.toFixed(2)}</p>
        <p>Shipping: ${shipping.toFixed(2)}</p>
        <p className="summary-total">Total: ${total.toFixed(2)}</p>
        <div className="coupon-row">
          <input value={code} onChange={(e)=>setCode(e.target.value.toUpperCase())} placeholder="Coupon" />
          <button onClick={()=>{ if(coupons[code]) { setDiscount(coupons[code]); toast.success('Coupon applied'); } else toast.error('Invalid coupon'); }}>Apply</button>
        </div>
        <button onClick={()=>navigate('/checkout')}>Proceed to checkout</button>
        <Link className="cart-link-btn" to="/">Continue Shopping</Link>
        <button onClick={()=>{cart.clear(); toast.success('Cart cleared');}}>Clear Cart</button>
      </div>
    </div>
  </section>;
};

export default CartPage;
