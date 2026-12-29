import { Link } from 'react-router-dom';
import { api, money } from '../api';
import { useApi } from '../hooks';

export default function Cart() {
  const { loading, data, reload } = useApi('/cart');
  const total = (data || []).reduce((sum, i) => sum + i.quantity * i.product.price, 0);

  const update = (cartId) => (e) => {
    e.preventDefault();
    const quantity = new FormData(e.target).get('quantity');
    api(`/cart/${cartId}?quantity=${quantity}`, 'PUT').then(reload);
  };
  const remove = (cartId) => (e) => {
    e.preventDefault();
    api(`/cart/${cartId}`, 'DELETE').then(reload);
  };

  return (
    <section className="cart-section">
      <h1>My Cart</h1>
      {!loading && (data?.length ? (
        <div className="cart-container">
          <div className="cart-items">
            {data.map(({ cartId, quantity, product }) => (
              <div className="cart-card" key={cartId}>
                <img src={'/' + product.imageUrl} alt={product.productName} />
                <div className="cart-info">
                  <h3>{product.productName}</h3>
                  <p>{product.brand}</p>
                  <p>Size: {product.size}</p>
                  <p>Color: {product.color}</p>
                  <h4>₹{money(product.price)}</h4>
                  <form className="quantity-form" onSubmit={update(cartId)}>
                    <input type="number" name="quantity" key={quantity} defaultValue={quantity} min="1" />{' '}
                    <button type="submit">Update</button>
                  </form>
                  <a href="#" className="remove-btn" onClick={remove(cartId)}>Remove</a>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <p>Total Amount</p>
            <h3>₹{money(total)}</h3>
            <Link to="/checkout" className="checkout-btn">Proceed to Checkout</Link>
          </div>
        </div>
      ) : (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <Link to="/products">Continue Shopping</Link>
        </div>
      ))}
    </section>
  );
}
