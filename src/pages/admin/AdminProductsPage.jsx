import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import AdminShell from '../../components/admin/AdminShell';

const empty = { name:'', description:'', fullDescription:'', price:10, stock:10, category:'Electronics', brand:'BrandX', sku:'', images:'https://picsum.photos/seed/new/600/600' };

const AdminProductsPage = () => {
  const { products, admin } = useApp();
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      images: form.images.split(',').map((i) => i.trim()).filter(Boolean),
      colors: ['#000000'],
      sizes: [],
    };
    if (editId) admin.updateProduct(editId, payload);
    else admin.addProduct(payload);
    setForm(empty);
    setEditId('');
  };

  return (
    <AdminShell title="Manage Products" subtitle="Create, update, activate, and remove catalog products.">
      <form className="grid2 admin-panel" onSubmit={submit}>
        <input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} placeholder="Product Name" />
        <input value={form.price} onChange={(e)=>setForm({...form,price:e.target.value})} placeholder="Price" />
        <input value={form.stock} onChange={(e)=>setForm({...form,stock:e.target.value})} placeholder="Stock" />
        <input value={form.category} onChange={(e)=>setForm({...form,category:e.target.value})} placeholder="Category" />
        <input value={form.brand} onChange={(e)=>setForm({...form,brand:e.target.value})} placeholder="Brand" />
        <input value={form.sku} onChange={(e)=>setForm({...form,sku:e.target.value})} placeholder="SKU" />
        <input value={form.images} onChange={(e)=>setForm({...form,images:e.target.value})} placeholder="Image URL or comma-separated URLs" />
        <textarea value={form.description} onChange={(e)=>setForm({...form,description:e.target.value, fullDescription:e.target.value})} placeholder="Description" />
        <button>{editId ? 'Update Product' : 'Add Product'}</button>
      </form>

      <div className="admin-list">
        {products.map((p)=><div key={p.id} className="card admin-row-card"><div className="row"><strong>{p.name}</strong><span>${p.price}</span><span>Stock {p.stock}</span></div><div className="row"><button onClick={()=>{setEditId(p.id); setForm({ ...p, images: (p.images||[]).join(', ') });}}>Edit</button><button onClick={()=>admin.deleteProduct(p.id)}>Delete</button><button onClick={()=>admin.updateProduct(p.id,{active:!p.active})}>{p.active?'Deactivate':'Activate'}</button></div></div>)}
      </div>
    </AdminShell>
  );
};

export default AdminProductsPage;
