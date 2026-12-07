import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, UserRound, ShoppingBag } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link className="brand" to="/" onClick={() => setOpen(false)}>
        <span>NAMI'S</span><small>COLLECTION</small>
      </Link>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/shop" onClick={() => setOpen(false)}>Shop</NavLink>
        <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
        <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
      </nav>
      <div className="nav-actions">
        <Link className="cart-nav" to="/cart" aria-label={`Cart with ${itemCount} items`}>
          <ShoppingBag size={19} /><span>Cart</span><b>{itemCount}</b>
        </Link>
        {user ? (
          <>
            <button className="icon-button" title="Dashboard" onClick={() => navigate(user.role === "admin" ? "/admin" : "/dashboard")}>
              <UserRound size={18} />
            </button>
            <button className="button ghost small" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link className="button ghost small" to="/login">Login</Link>
            <Link className="button primary small" to="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </header>
  );
}
