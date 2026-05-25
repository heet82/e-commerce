import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';

const WishlistPage = () => {
  const { products, wishlist, cart } = useApp();
  const ids = wishlist.get();
  const items = products.filter((p) => ids.includes(p.id));

  return <section><h2>Wishlist</h2><button onClick={()=>items.forEach((p)=>cart.add(p,1))}>Move all to cart</button>{items.map((p)=><div key={p.id} className="cart-row"><img src={p.images[0]} alt="" /><span>{p.name}</span><button onClick={()=>{cart.add(p,1); toast.success('Added to cart');}}>Add to cart</button><button onClick={()=>wishlist.toggle(p.id)}>Remove</button></div>)}</section>;
};

export default WishlistPage;
