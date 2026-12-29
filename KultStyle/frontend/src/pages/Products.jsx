import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useApi } from '../hooks';

export default function Products() {
  const [params] = useSearchParams();
  const categoryId = params.get('categoryId');
  const categories = useApi('/categories').data || [];
  const { loading, data } = useApi(categoryId ? `/products?categoryId=${categoryId}` : '/products');

  return (
    <>
      <section className="shop-banner">
        <div className="shop-banner-overlay">
          <h1>KultStyle Collection</h1>
          <p>Explore fashion essentials curated for every style.</p>
        </div>
      </section>

      <section className="shop-section">
        <aside className="shop-sidebar">
          <h3>Categories</h3>
          <Link to="/products">All Products</Link>
          {categories.map((c) => (
            <Link key={c.categoryId} to={`/products?categoryId=${c.categoryId}`}>{c.categoryName}</Link>
          ))}
        </aside>

        <div className="shop-content">
          <div className="shop-topbar"><h2>Products</h2></div>
          <div className="product-grid">
            {data?.map((p) => <ProductCard key={p.productId} product={p} />)}
            {!loading && !data?.length && <p>No products found.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
