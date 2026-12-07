import { Check } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function OrderConfirmation() {
  const { state } = useLocation();
  const order = state?.order;

  if (!order) {
    return <main className="empty-state"><h1>Order details aren't available.</h1><Link className="button primary" to="/shop">Continue Shopping</Link></main>;
  }

  return (
    <main className="confirmation-page">
      <div className="confirmation-mark"><Check size={30} /></div>
      <p className="eyebrow">ORDER RECEIVED</p>
      <h1>Thank you for your order.</h1>
      <p>We've received your order and will prepare it with care. Payment is due on delivery.</p>
      <div className="confirmation-card">
        <div><span>Order reference</span><strong>{order._id}</strong></div>
        <div><span>Order total</span><strong>PKR {order.total.toLocaleString()}</strong></div>
        <div><span>Status</span><strong className="role-badge">{order.status}</strong></div>
      </div>
      <Link className="button primary" to="/shop">Continue Shopping</Link>
    </main>
  );
}
