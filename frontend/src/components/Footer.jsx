import { Instagram, Facebook, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="brand footer-brand"><span>NAMI'S</span><small>COLLECTION</small></div>
          <p>Thoughtfully curated fashion for timeless, confident style.</p>
        </div>
        <div><h4>Explore</h4><Link to="/shop">Collections</Link><Link to="/about">Our Story</Link><Link to="/contact">Contact Us</Link></div>
        <div><h4>Customer Care</h4><a href="#">Shipping & Returns</a><a href="#">Size Guide</a><a href="#">Privacy Policy</a></div>
        <div><h4>Get in Touch</h4><p><MapPin size={15} /> Lahore, Pakistan</p><p><Phone size={15} /> +92 300 1234567</p><p><Mail size={15} /> hello@namiscollection.com</p></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Nami's Collection</span><div><Instagram size={18} /><Facebook size={18} /></div></div>
    </footer>
  );
}
