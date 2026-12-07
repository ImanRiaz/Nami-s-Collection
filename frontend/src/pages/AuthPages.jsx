import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export function Signup() {
  const [form, setForm] = useState({ fullName: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.fullName.trim()) return setError("Full name is required");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError("Enter a valid email address");
    if (form.password.length < 8) return setError("Password must be at least 8 characters");
    if (form.password !== form.confirmPassword) return setError("Passwords do not match");
    setLoading(true);
    try {
      await api.post("/auth/register", form);
      navigate("/login", { state: { message: "Registration successful. Please log in." } });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally { setLoading(false); }
  };

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <main className="auth-page"><div className="auth-visual"><div><p className="eyebrow">WELCOME TO NAMI'S</p><h2>Style that feels<br />like you.</h2></div></div>
      <div className="auth-form-wrap"><form className="auth-form" onSubmit={submit}><p className="eyebrow">CREATE YOUR ACCOUNT</p><h1>Join Nami's</h1>{error && <div className="alert error">{error}</div>}
        <label>Full Name<input name="fullName" value={form.fullName} onChange={change} placeholder="Your full name" /></label>
        <label>Email Address<input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" /></label>
        <label>Password<div className="password-field"><input name="password" type={show ? "text" : "password"} value={form.password} onChange={change} placeholder="At least 8 characters" /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</button></div></label>
        <label>Confirm Password<input name="confirmPassword" type="password" value={form.confirmPassword} onChange={change} placeholder="Repeat your password" /></label>
        <button className="button primary auth-submit" disabled={loading}>{loading ? "Creating account..." : "Create Account"}</button><p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </form></div>
    </main>
  );
}

export function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const submit = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const user = await login(form);
      const redirectTo = location.state?.from?.pathname;
      navigate(redirectTo || (user.role === "admin" ? "/admin" : "/dashboard"), { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally { setLoading(false); }
  };

  return (
    <main className="auth-page"><div className="auth-visual login-visual"><div><p className="eyebrow">WELCOME BACK</p><h2>Your style,<br />your story.</h2></div></div>
      <div className="auth-form-wrap"><form className="auth-form" onSubmit={submit}><p className="eyebrow">ACCOUNT LOGIN</p><h1>Welcome Back</h1>{error && <div className="alert error">{error}</div>}
        <label>Email Address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
        <label>Password<div className="password-field"><input type={show ? "text" : "password"} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Your password" /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</button></div></label>
        <button className="button primary auth-submit" disabled={loading}>{loading ? "Signing in..." : "Sign In"}</button><p className="auth-switch">New to Nami's? <Link to="/signup">Create an account</Link></p>
      </form></div>
    </main>
  );
}
