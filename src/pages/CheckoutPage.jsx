import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useApp } from '../context/AppContext';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, products, placeOrder } = useApp();
  const [step, setStep] = useState(2);
  const [shipping, setShipping] = useState({ fullName: '', address1: '', city: '', state: '', zip: '', country: 'USA', phone: '' });
  const [payment, setPayment] = useState({ method: 'card', cardNumber: '' });
  const [agree, setAgree] = useState(false);

  const items = cart.getItems().map((i) => ({ ...i, ...products.find((p) => p.id === i.productId), price: products.find((p) => p.id === i.productId)?.price || 0 }));
  const subtotal = useMemo(() => items.reduce((s, i) => s + i.price * i.qty, 0), [items]);

  const submit = () => {
    if (!agree) return toast.error('Accept terms first');
    const order = placeOrder({ items, shipping, payment });
    toast.success('Order placed successfully');
    navigate(`/order-success/${order.id}`);
  };

  return <section>
    <h2>Checkout - Step {step}</h2>
    {step === 2 && <div className="grid2">
      <input placeholder="Full Name" value={shipping.fullName} onChange={(e)=>setShipping({...shipping, fullName:e.target.value})} />
      <input placeholder="Address" value={shipping.address1} onChange={(e)=>setShipping({...shipping, address1:e.target.value})} />
      <input placeholder="City" value={shipping.city} onChange={(e)=>setShipping({...shipping, city:e.target.value})} />
      <input placeholder="State" value={shipping.state} onChange={(e)=>setShipping({...shipping, state:e.target.value})} />
      <input placeholder="Zip" value={shipping.zip} onChange={(e)=>setShipping({...shipping, zip:e.target.value})} />
      <input placeholder="Phone" value={shipping.phone} onChange={(e)=>setShipping({...shipping, phone:e.target.value})} />
    </div>}
    {step === 3 && <div><select value={payment.method} onChange={(e)=>setPayment({...payment, method:e.target.value})}><option value="card">Card</option><option value="paypal">PayPal</option><option value="cod">Cash on Delivery</option><option value="upi">UPI</option></select><input placeholder="Dummy payment field" value={payment.cardNumber} onChange={(e)=>setPayment({...payment, cardNumber:e.target.value})} /></div>}
    {step === 4 && <div><h3>Order Review</h3><p>Items: {items.length}</p><p>Subtotal: ${subtotal.toFixed(2)}</p><label><input type="checkbox" checked={agree} onChange={(e)=>setAgree(e.target.checked)} /> I agree to terms</label></div>}
    <div className="row"><button disabled={step===2} onClick={()=>setStep((s)=>s-1)}>Back</button>{step<4?<button onClick={()=>setStep((s)=>s+1)}>Next</button>:<button onClick={submit}>Place Order</button>}</div>
  </section>;
};

export default CheckoutPage;
