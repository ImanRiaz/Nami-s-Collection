import { LayoutDashboard, UserRound, ShoppingBag, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ isAdmin = false }) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const handleLogout = async () => { await logout(); navigate("/"); };
  return (
    <aside className="sidebar">
      <div className="brand sidebar-brand"><span>NAMI'S</span><small>COLLECTION</small></div>
      <nav>
        <button className="active" onClick={() => navigate(isAdmin ? "/admin" : "/dashboard")}><LayoutDashboard /> <span>Dashboard</span></button>
        <button onClick={() => navigate("/profile")}><UserRound /> <span>My Profile</span></button>
        <button onClick={() => navigate("/shop")}><ShoppingBag /> <span>Shop</span></button>
      </nav>
      <button className="logout-button" onClick={handleLogout}><LogOut /> <span>Logout</span></button>
    </aside>
  );
}
