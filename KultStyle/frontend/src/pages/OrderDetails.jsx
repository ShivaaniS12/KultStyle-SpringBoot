import { Link, useSearchParams } from 'react-router-dom';
import { money } from '../api';
import { useApi } from '../hooks';

export default function OrderDetails() {
  const [params] = useSearchParams();
  const { loading, data } = useApi(`/orders/${params.get('orderId')}`);

  if (loading) return <section className="order-details-section" />;
  if (!data) {
    return (
      <section className="order-details-section">
        <div className="empty-cart">
          <h2>Order not found</h2>
          <Link to="/my-orders">Back to My Orders</Link>
        </div>
      </section>
    );
  }
  const { order, payment, items } = data;

  return (
    <section className="order-details-section">
      <h1>Order Details</h1>
      <div className="order-info-box">
        <p><strong>Order ID:</strong> #{order.orderId}</p>
        <p><strong>Order Date:</strong> {order.orderDate}</p>
        <p><strong>Order Status:</strong> {order.orderStatus}</p>
        <p><strong>Total Amount:</strong> ₹{money(order.totalAmount)}</p>
        {payment && (
          <>
            <p><strong>Payment Method:</strong> {payment.paymentMethod}</p>
            <p><strong>Payment Status:</strong> {payment.paymentStatus}</p>
          </>
        )}
      </div>
      <h2>Products</h2>
      <div className="order-items-list">
        {items.map(({ product, quantity, price }) => (
          <div className="order-item-card" key={product.productId}>
            <img src={'/' + product.imageUrl} alt={product.productName} />
            <div>
              <h3>{product.productName}</h3>
              <p>{product.brand}</p>
              <p>Quantity: {quantity}</p>
              <p>Price: ₹{money(price)}</p>
              <p>Subtotal: ₹{money(price * quantity)}</p>
            </div>
          </div>
        ))}
      </div>
      <Link to="/my-orders" className="back-btn">Back to My Orders</Link>
    </section>
  );
}
