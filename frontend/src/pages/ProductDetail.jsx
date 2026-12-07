import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const product = products.find((item) => item.id === Number(productId));

  if (!product) {
    return <main className="empty-state"><h1>We couldn't find that piece.</h1><Link className="button primary" to="/shop">Back to Shop</Link></main>;
  }

  const addItem = () => {
    addToCart(product, quantity);
    navigate("/cart");
  };

  return (
    <main className="detail-page">
      <div className="detail-breadcrumb"><Link to="/shop"><ArrowLeft size={16} /> Back to collection</Link></div>
      <section className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.name} /></div>
        <div className="detail-info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <strong className="detail-price">PKR {product.price.toLocaleString()}</strong>
          <p className="detail-description">{product.description || "Thoughtfully selected for effortless, everyday elegance. Made with beautiful details and a comfortable fit, this piece brings a refined touch to your wardrobe."}</p>
          <p className="detail-note">Complimentary delivery on your order. Easy returns within 7 days.</p>
          <div className="quantity-control">
            <span>Quantity</span>
            <div><button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={15} /></button><b>{quantity}</b><button aria-label="Increase quantity" onClick={() => setQuantity(Math.min(10, quantity + 1))}><Plus size={15} /></button></div>
          </div>
          <button className="button primary detail-add" onClick={addItem}><ShoppingBag size={17} /> Add to Cart</button>
          <Link className="continue-shopping" to="/shop">Continue browsing</Link>
        </div>
      </section>
    </main>
  );
}
