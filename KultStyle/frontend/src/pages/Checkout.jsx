import { Navigate, useNavigate } from 'react-router-dom';
import { api, money } from '../api';
import { useApi } from '../hooks';

export default function Checkout({ user }) {
  const { loading, data } = useApi('/cart');
  const navigate = useNavigate();

  if (loading) return <section className="checkout-section" />;
  if (!data?.length) return <Navigate to="/cart" replace />;
  const total = data.reduce((sum, i) => sum + i.quantity * i.product.price, 0);

  const placeOrder = (e) => {
    e.preventDefault();
    const button = e.nativeEvent.submitter;
    button.disabled = true; // prevents a double order
    api('/orders', 'POST', Object.fromEntries(new FormData(e.target)))
      .then((order) => navigate(`/order-success?orderId=${order.orderId}`))
      .catch(() => { button.disabled = false; });
  };

  return (
    <section className="checkout-section">
      <h1>Checkout</h1>
      <div className="checkout-container">
        <div className="checkout-left">
          <div className="checkout-box">
            <h2>Delivery Details</h2>
            <p><strong>Name:</strong> {user.fullName}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Address:</strong> {user.address}</p>
          </div>
          <div className="checkout-box">
            <h2>Payment Method</h2>
            <form onSubmit={placeOrder}>
              <label className="payment-option">
                <input type="radio" name="paymentMethod" value="COD" defaultChecked /> Cash on Delivery
              </label>{' '}
              <label className="payment-option">
                <input type="radio" name="paymentMethod" value="UPI" /> UPI
              </label>{' '}
              <label className="payment-option">
                <input type="radio" name="paymentMethod" value="Card" /> Debit / Credit Card
              </label>{' '}
              <button type="submit" className="place-order-btn">Place Order</button>
            </form>
          </div>
        </div>
        <div className="checkout-right">
          <div className="checkout-box">
            <h2>Order Summary</h2>
            {data.map(({ cartId, quantity, product }) => (
              <div className="summary-item" key={cartId}>
                <div>
                  <h4>{product.productName}</h4>
                  <p>Qty: {quantity}</p>
                </div>
                <p>₹{money(product.price * quantity)}</p>
              </div>
            ))}
            <hr />
            <div className="summary-total">
              <h3>Total</h3>
              <h3>₹{money(total)}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
