import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';

const SearchPage = () => {
  const { products } = useApp();
  const [q, setQ] = useState('');
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(500);
  const [rating, setRating] = useState(0);

  const result = useMemo(() => products.filter((p)=>p.name.toLowerCase().includes(q.toLowerCase()) && p.price>=min && p.price<=max && p.rating>=rating), [products,q,min,max,rating]);

  return <section><h2>Advanced Search</h2><input placeholder="Search" value={q} onChange={(e)=>setQ(e.target.value)} /><div className="row"><input type="number" value={min} onChange={(e)=>setMin(Number(e.target.value))} /><input type="number" value={max} onChange={(e)=>setMax(Number(e.target.value))} /><input type="number" min="0" max="5" value={rating} onChange={(e)=>setRating(Number(e.target.value))} /></div><p>Results found: {result.length}</p><div className="product-grid">{result.map((p)=><article className="card" key={p.id}><img src={p.images[0]} alt="" /><h4>{p.name}</h4><p>${p.price}</p></article>)}</div></section>;
};

export default SearchPage;
