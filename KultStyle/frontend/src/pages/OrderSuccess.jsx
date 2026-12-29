import { Link, useSearchParams } from 'react-router-dom';
import { money } from '../api';
import { useApi } from '../hooks';

export default function OrderSuccess() {
  const [params] = useSearchParams();
  const order = useApi(`/orders/${params.get('orderId')}`).data?.order;

  return (
    <section className="success-section">
      <div className="success-box">
        <h1>Order Placed Successfully!</h1>
        {order && (
          <>
            <p>Thank you for shopping with KultStyle.</p>
            <h3>Order ID: #{order.orderId}</h3>
            <h3>Total Amount: ₹{money(order.totalAmount)}</h3>
            <h3>Status: {order.orderStatus}</h3>
            <Link to="/my-orders" className="success-btn">View My Orders</Link>{' '}
            <Link to="/products" className="success-btn secondary">Continue Shopping</Link>
          </>
        )}
      </div>
    </section>
  );
}
