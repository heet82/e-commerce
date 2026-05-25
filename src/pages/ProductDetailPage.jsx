import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { useApp } from '../context/AppContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, reviews, cart, wishlist } = useApp();
  const product = products.find((p) => p.id === id);
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);

  if (!product) return <div>Product not found.</div>;

  const productReviews = reviews.filter((r) => r.productId === id);

  return <section>
    <div className="detail-grid">
      <div>
        <img className="detail-img" src={product.images[img]} alt={product.name} />
        <div className="thumbs">{product.images.map((u, i) => <img key={u} src={u} alt="thumb" onClick={() => setImg(i)} />)}</div>
      </div>
      <div>
        <h2>{product.name}</h2><p>{product.fullDescription}</p><p>${product.price}</p>
        <p>SKU: {product.sku} | Brand: {product.brand}</p>
        <p>Stock: {product.stock < 1 ? 'Out of Stock' : product.stock < 10 ? 'Low Stock' : 'In Stock'}</p>
        <div className="row"><button style={{height:30, padding: '5px 10px'}} onClick={() => setQty((q) => Math.max(1,q-1))}>-</button><span>{qty}</span><button style={{height:30, padding: '5px 10px'}} onClick={() => setQty((q)=>Math.min(product.stock,q+1))}>+</button></div>
        <p></p>
        <div className="row"><button onClick={()=>{ const r=cart.add(product,qty); r.ok?toast.success('Added'):toast.error(r.message); }}>Add to Cart</button> <button onClick={()=>navigate('/checkout')}>Buy Now</button><button onClick={()=>{wishlist.toggle(product.id); toast.success('Wishlist updated');}}>Add to wishlist</button></div>
        
        <p>Estimated delivery: {new Date(Date.now() + 4*86400000).toDateString()}</p>
      </div>
    </div>
    <h3>Reviews</h3>
    {productReviews.map((r)=><div key={r.id}><strong>{r.userName}</strong> - ?{r.rating} - {r.comment}</div>)}
  </section>;
};

export default ProductDetailPage;
