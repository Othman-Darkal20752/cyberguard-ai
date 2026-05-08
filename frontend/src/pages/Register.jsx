import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import Logo from "../components/Logo";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/auth/register/", formData);
      navigate("/login");
    } catch (err) {
      setError("Registration failed. Username may already exist.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white cyber-grid">
      <div className="w-full max-w-lg">
        <div className="mb-10 flex justify-center"><Logo /></div>
        <div className="card-surface rounded-3xl p-8 md:p-10">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold">Create Account</h1>
            <p className="mt-3 text-slate-400">Start protecting yourself from cyber threats</p>
          </div>

          {error && <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">Username</label>
              <input name="username" value={formData.username} onChange={handleChange} className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10" placeholder="Enter username" required />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">Email</label>
              <input name="email" type="email" value={formData.email} onChange={handleChange} className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10" placeholder="Enter email" required />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">Password</label>
              <input name="password" type="password" value={formData.password} onChange={handleChange} className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10" placeholder="Create password" required />
            </div>
            <button disabled={loading} className="w-full rounded-2xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? "Creating account..." : "Create Account →"}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-400">Already have an account? <Link to="/login" className="font-semibold text-cyan-300 hover:underline">Login</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Register;
