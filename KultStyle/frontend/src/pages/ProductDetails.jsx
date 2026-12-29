import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api, money } from '../api';
import { useApi } from '../hooks';

export default function ProductDetails() {
  const [params] = useSearchParams();
  const id = params.get('id');
  const { loading, data: product } = useApi(`/products/${id}`);
  const sizes = useApi(`/products/${id}/sizes`).data || [];
  const [sizeId, setSizeId] = useState('');
  const navigate = useNavigate();
  const size = sizes.find((s) => String(s.sizeId) === sizeId) || sizes[0];

  const add = (list) => (e) => {
    e.preventDefault();
    api(`/${list}/${id}`, 'POST')
      .then(() => navigate('/' + list))
      .catch((err) => err.status === 401 && navigate('/login'));
  };

  if (loading) return <section className="product-details-section" />;
  if (!product) return <section className="product-details-section"><h2>Product not found</h2></section>;

  return (
    <section className="product-details-section">
      <div className="product-details-image">
        <img src={'/' + product.imageUrl} alt={product.productName} />
      </div>
      <div className="product-details-info">
        <p className="brand-name">{product.brand}</p>
        <h1>{product.productName}</h1>
        <h2>₹{money(product.price)}</h2>
        <p className="product-desc">{product.description}</p>
        <div className="product-meta">
          <p><strong>Color:</strong> {product.color}</p>
          <div className="size-box">
            <label><strong>Select Size:</strong></label>{' '}
            <select name="sizeId" id="sizeSelect" value={sizeId} onChange={(e) => setSizeId(e.target.value)}>
              {sizes.map((s) => <option key={s.sizeId} value={s.sizeId}>{s.size}</option>)}
              {!sizes.length && <option value="">Free Size</option>}
            </select>
            <p id="stockText">Available: {size ? size.stockQuantity : 'Available'}</p>
          </div>
        </div>
        <div className="product-actions">
          <a href="#" className="cart-btn" onClick={add('cart')}>Add to Cart</a>{' '}
          <a href="#" className="wishlist-btn" onClick={add('wishlist')}>Add to Wishlist</a>
        </div>
      </div>
    </section>
  );
}
