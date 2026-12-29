import { Link } from 'react-router-dom';
import { money } from '../api';

export default function ProductCard({ product, children }) {
  return (
    <div className="product-card">
      <img src={'/' + product.imageUrl} alt={product.productName} />
      <h3>{product.productName}</h3>
      <p>{product.brand}</p>
      <h4>₹{money(product.price)}</h4>
      <Link to={`/product-details?id=${product.productId}`} className="view-btn">View Details</Link>{' '}
      {children}
    </div>
  );
}
