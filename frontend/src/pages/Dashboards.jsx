import { useEffect, useState } from "react";
import { Search, Pencil, Trash2, Users, UserCheck, ShieldCheck, ShoppingBag } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export function UserDashboard() {
  const { user } = useAuth();
  return (
    <main className="dashboard-layout"><Sidebar />
      <section className="dashboard-main"><div className="dashboard-header"><div><p className="eyebrow">MY ACCOUNT</p><h1>Welcome, {user?.fullName?.split(" ")[0]}</h1></div></div>
        <div className="account-grid"><article className="account-card"><p className="eyebrow">ACCOUNT DETAILS</p><h2>{user?.fullName}</h2><dl><div><dt>Email</dt><dd>{user?.email}</dd></div><div><dt>Role</dt><dd><span className="role-badge">{user?.role}</span></dd></div><div><dt>Member since</dt><dd>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Today"}</dd></div></dl></article>
          <article className="welcome-card"><ShoppingBag /><h2>Discover your next favourite</h2><p>Explore our latest thoughtfully curated pieces.</p><a className="button light" href="/shop">Go to Shop</a></article></div>
      </section>
    </main>
  );
}

export function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const loadUsers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/users");
      setUsers(data.users);
    } catch (err) { setError(err.response?.data?.message || "Unable to load users"); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadUsers(); }, []);

  const deleteUser = async (target) => {
    if (!window.confirm(`Delete ${target.fullName}? This action cannot be undone.`)) return;
    try {
      await api.delete(`/users/${target._id}`);
      setSuccess("User deleted successfully");
      setError("");
      loadUsers();
    } catch (err) { setError(err.response?.data?.message || "Unable to delete user"); }
  };

  const changeRole = async (target, role) => {
    try {
      await api.put(`/users/${target._id}`, { role });
      setSuccess("User role updated");
      setError("");
      loadUsers();
    } catch (err) { setError(err.response?.data?.message || "Unable to update role"); }
  };

  const filtered = users.filter(u =>
    u.fullName.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="dashboard-layout"><Sidebar isAdmin />
      <section className="dashboard-main"><div className="dashboard-header"><div><p className="eyebrow">ADMIN DASHBOARD</p><h1>Welcome, {user?.fullName?.split(" ")[0]}</h1></div></div>
        {error && <div className="alert error">{error}</div>}{success && <div className="alert success">{success}</div>}
        <div className="summary-grid"><article><div className="summary-icon"><Users /></div><div><p>Total Users</p><strong>{users.length}</strong></div></article><article><div className="summary-icon sage"><UserCheck /></div><div><p>Customers</p><strong>{users.filter(u => u.role === "user").length}</strong></div></article><article><div className="summary-icon rose"><ShieldCheck /></div><div><p>Administrators</p><strong>{users.filter(u => u.role === "admin").length}</strong></div></article></div>
        <div className="table-card"><div className="table-toolbar"><h2>Registered Users</h2><label className="search-box"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or email" /></label></div>
          {loading ? <p className="table-state">Loading users...</p> : <div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Registered</th><th>Actions</th></tr></thead><tbody>{filtered.map(u => <tr key={u._id}><td><strong>{u.fullName}</strong></td><td>{u.email}</td><td><select className="role-select" value={u.role} onChange={e => changeRole(u, e.target.value)} disabled={u._id === user.id}><option value="user">user</option><option value="admin">admin</option></select></td><td>{new Date(u.createdAt).toLocaleDateString()}</td><td><button className="table-action" title="Edit role" onClick={() => document.querySelector(".role-select")?.focus()}><Pencil size={16} /></button><button className="table-action danger" title="Delete user" onClick={() => deleteUser(u)} disabled={u._id === user.id}><Trash2 size={16} /></button></td></tr>)}</tbody></table></div>}
        </div>
      </section>
    </main>
  );
}

export function Profile() {
  const { user, setUser } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => { setFullName(user?.fullName || ""); setEmail(user?.email || ""); }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    setMessage(""); setError("");
    try {
      const body = { fullName, email };
      if (password) body.password = password;
      const { data } = await api.put(`/users/${user.id}`, body);
      setUser({ ...data.user, id: data.user._id || data.user.id });
      setPassword("");
      setMessage("Profile updated successfully");
    } catch (err) { setError(err.response?.data?.message || "Unable to update profile"); }
  };

  return (
    <main className="dashboard-layout"><Sidebar isAdmin={user?.role === "admin"} />
      <section className="dashboard-main"><div className="dashboard-header"><div><p className="eyebrow">PERSONAL SETTINGS</p><h1>My Profile</h1></div></div>
        <form className="profile-form" onSubmit={submit}>{message && <div className="alert success">{message}</div>}{error && <div className="alert error">{error}</div>}<label>Full Name<input value={fullName} onChange={e => setFullName(e.target.value)} required /></label><label>Email Address<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label><label>New Password <small>(leave blank to keep current)</small><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" /></label><button className="button primary" type="submit">Save Changes</button></form>
      </section>
    </main>
  );
}
