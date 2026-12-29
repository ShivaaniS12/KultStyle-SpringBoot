import { Link } from 'react-router-dom';
import { money } from '../api';
import { useApi } from '../hooks';

export default function MyOrders() {
  const { loading, data } = useApi('/orders');

  return (
    <section className="orders-section">
      <h1>My Orders</h1>
      {!loading && (data?.length ? (
        <div className="orders-table">
          <table>
            <thead>
              <tr><th>Order ID</th><th>Total Amount</th><th>Status</th><th>Order Date</th><th>Action</th></tr>
            </thead>
            <tbody>
              {data.map((o) => (
                <tr key={o.orderId}>
                  <td>#{o.orderId}</td>
                  <td>₹{money(o.totalAmount)}</td>
                  <td>{o.orderStatus}</td>
                  <td>{o.orderDate}</td>
                  <td><Link to={`/order-details?orderId=${o.orderId}`} className="table-btn">View Details</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-cart">
          <h2>No orders found</h2>
          <Link to="/products">Start Shopping</Link>
        </div>
      ))}
    </section>
  );
}
