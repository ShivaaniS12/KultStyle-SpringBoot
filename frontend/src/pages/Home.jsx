import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useApi } from '../hooks';

export default function Home() {
  const categories = useApi('/categories').data || [];
  const latest = useApi('/products/latest').data || [];

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>New In Style</h1>
          <p>Discover modern fashion collections made for everyday confidence.</p>
          <Link to="/products" className="hero-btn">Shop Now</Link>
        </div>
      </section>

      <section className="section">
        <h2>Shop By Category</h2>
        <div className="category-grid">
          {categories.map((c) => (
            <Link key={c.categoryId} to={`/products?categoryId=${c.categoryId}`} className="category-card">
              <h3>{c.categoryName}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Latest Products</h2>
        <div className="product-grid">
          {latest.map((p) => <ProductCard key={p.productId} product={p} />)}
        </div>
      </section>
    </>
  );
}
