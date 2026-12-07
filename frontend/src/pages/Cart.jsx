import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();

  if (!items.length) {
    return (
      <main className="empty-state">
        <ShoppingBag size={36} />
        <p className="eyebrow">YOUR CART</p>
        <h1>Your basket is waiting.</h1>
        <p>Explore the collection and find something you love.</p>
        <Link className="button primary" to="/shop">Continue Shopping</Link>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <section className="page-banner"><p className="eyebrow">YOUR SELECTION</p><h1>Shopping Cart</h1></section>
      <section className="cart-content">
        <div className="cart-items">
          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <Link to={`/product/${item.id}`} className="cart-item-image"><img src={item.image} alt={item.name} /></Link>
              <div className="cart-item-details">
                <p className="eyebrow">{item.category}</p>
                <Link to={`/product/${item.id}`}><h2>{item.name}</h2></Link>
                <strong>PKR {item.price.toLocaleString()}</strong>
                <div className="quantity-control compact">
                  <div><button aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button><b>{item.quantity}</b><button aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button></div>
                </div>
              </div>
              <div className="cart-item-total"><strong>PKR {(item.price * item.quantity).toLocaleString()}</strong><button className="remove-item" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={17} /></button></div>
            </article>
          ))}
          <Link className="continue-shopping" to="/shop">Continue shopping</Link>
        </div>
        <aside className="cart-summary">
          <p className="eyebrow">ORDER SUMMARY</p>
          <div><span>Subtotal</span><strong>PKR {subtotal.toLocaleString()}</strong></div>
          <div><span>Delivery</span><strong>Complimentary</strong></div>
          <div className="summary-total"><span>Total</span><strong>PKR {subtotal.toLocaleString()}</strong></div>
          <Link className="button primary checkout-button" to="/checkout">Proceed to Checkout <ArrowRight size={17} /></Link>
          <p className="secure-note">Secure checkout · Easy 7-day returns</p>
        </aside>
      </section>
    </main>
  );
}
