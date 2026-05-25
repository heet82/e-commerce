import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useApp } from '../context/AppContext';

const HomePage = () => {
  const { products, wishlist, cart } = useApp();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [view, setView] = useState('grid');

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    if (sort === 'l2h') list = [...list].sort((a,b)=>a.price-b.price);
    if (sort === 'h2l') list = [...list].sort((a,b)=>b.price-a.price);
    if (sort === 'rating') list = [...list].sort((a,b)=>b.rating-a.rating);
    if (sort === 'newest') list = [...list].sort((a,b)=>b.createdAt-a.createdAt);
    return list;
  }, [products, search, sort]);

  const pageItems = filtered.slice(0, page * 10);

  return (
    <section>
      <div className="toolbar">
        <input placeholder="Search products..." value={search} onChange={(e)=>setSearch(e.target.value)} />
        <select value={sort} onChange={(e)=>setSort(e.target.value)}>
          <option value="newest">Newest</option><option value="l2h">Price Low to High</option><option value="h2l">Price High to Low</option><option value="rating">Rating</option>
        </select>
        <button onClick={()=>setView(view==='grid'?'list':'grid')}>{view === 'grid' ? 'List' : 'Grid'} View</button>
      </div>
      <div className={view === 'grid' ? 'product-grid' : 'product-list'}>
        {pageItems.length === 0 && <p>No products available yet. Admin can add products from Admin Dashboard.</p>}
        {pageItems.map((p) => (
          <article className="card" key={p.id}>
            <Link to={`/product/${p.id}`}><img src={p.images[0]} alt={p.name} /></Link>
            <h3>{p.name}</h3>
            <p>${p.price}  {!!p.discount && <small className="badge">-{p.discount}%</small>}</p>
            <p>⭐ {p.rating}</p>
            
            <div className="row">
              <button style={{height:30, padding: '5px 10px'}} onClick={()=>{ const r = cart.add(p,1); r.ok ? toast.success('Added to cart') : toast.error(r.message); }}>Add to Cart</button>
              <button style={{height:30, padding: '5px 10px'}} onClick={()=>{ wishlist.toggle(p.id); toast.success('Wishlist updated'); }}>❤️</button>
            </div>
          </article>
        ))}
      </div>
      {filtered.length > pageItems.length && <button onClick={() => setPage((p)=>p+1)}>Load More</button>}
    </section>
  );
};

export default HomePage;
