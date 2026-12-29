import { Link } from 'react-router-dom';
import { api } from '../api';
import ProductCard from '../components/ProductCard';
import { useApi } from '../hooks';

export default function Wishlist() {
  const { loading, data, reload } = useApi('/wishlist');
  const remove = (id) => (e) => {
    e.preventDefault();
    api(`/wishlist/${id}`, 'DELETE').then(reload);
  };

  return (
    <section className="wishlist-section">
      <h1>My Wishlist</h1>
      {!loading && (data?.length ? (
        <div className="product-grid">
          {data.map(({ wishlistId, product }) => (
            <ProductCard key={wishlistId} product={product}>
              <a href="#" className="remove-btn" onClick={remove(wishlistId)}>Remove</a>
            </ProductCard>
          ))}
        </div>
      ) : (
        <div className="empty-cart">
          <h2>Your wishlist is empty</h2>
          <Link to="/products">Continue Shopping</Link>
        </div>
      ))}
    </section>
  );
}
