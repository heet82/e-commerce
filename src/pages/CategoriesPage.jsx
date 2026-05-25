import { useApp } from '../context/AppContext';

const CategoriesPage = () => {
  const { products } = useApp();
  const categoryNames = [...new Set(products.map((p)=>p.category))];

  return <section><h2>Categories</h2><div className="product-grid">{categoryNames.map((name)=><article className="card" key={name}><img src={`https://picsum.photos/seed/${name}/400/220`} alt={name} /><h3>{name}</h3><p>{products.filter((p)=>p.category===name).length} products</p></article>)}</div></section>;
};

export default CategoriesPage;
