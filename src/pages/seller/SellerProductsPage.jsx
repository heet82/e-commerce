import { useState } from 'react';
import toast from 'react-hot-toast';
import { useApp } from '../../context/AppContext';

const SellerProductsPage = () => {
  const { products, currentSeller, seller } = useApp();
  const mine = products.filter((p)=>p.sellerId===currentSeller?.id);
  const [form, setForm] = useState({ name:'', description:'', price:10, stock:10, category:'Electronics', brand:'Nova', images:['https://picsum.photos/seed/new/600/600'], sizes:[], colors:['#000000'], sku:'' });

  return <section><h2>Seller Products</h2><form className="grid2" onSubmit={(e)=>{e.preventDefault(); seller.addProduct({ ...form, price:Number(form.price), stock:Number(form.stock) }); toast.success('Product added');}}><input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} placeholder="Product Name" /><input value={form.price} onChange={(e)=>setForm({...form,price:e.target.value})} placeholder="Price" /><input value={form.stock} onChange={(e)=>setForm({...form,stock:e.target.value})} placeholder="Stock" /><input value={form.category} onChange={(e)=>setForm({...form,category:e.target.value})} placeholder="Category" /><input value={form.brand} onChange={(e)=>setForm({...form,brand:e.target.value})} placeholder="Brand" /><input value={form.sku} onChange={(e)=>setForm({...form,sku:e.target.value})} placeholder="SKU" /><textarea value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} placeholder="Description" /><button>Add Product</button></form>{mine.map((p)=><div key={p.id} className="cart-row"><span>{p.name}</span><span>Stock {p.stock}</span><button onClick={()=>seller.updateProduct(p.id,{active:!p.active})}>{p.active?'Deactivate':'Activate'}</button><button onClick={()=>seller.deleteProduct(p.id)}>Delete</button></div>)}</section>;
};

export default SellerProductsPage;
