import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Brain } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { detail?: string } } };
      setError(axiosErr.response?.data?.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFCF8] to-[#FFF9F0] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 mb-4 select-none">
            <Brain className="h-10 w-10 text-[#F4B942]" />
            <h1 className="text-3xl font-black text-slate-800 font-display">Mindora AI</h1>
          </div>
          <p className="text-slate-500 font-medium">Sign in to your learning platform</p>
        </div>

        <div className="bg-white rounded-[24px] border-2 border-[#FFD76A]/40 shadow-xl p-8">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-[#EF4444] rounded-lg text-sm font-bold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-extrabold text-slate-600 mb-1">Name</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#F4B942] focus:border-transparent outline-none transition-all text-slate-800"
                placeholder="Enter your name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-extrabold text-slate-600 mb-1">Date of Birth (Password)</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#F4B942] focus:border-transparent outline-none transition-all text-slate-800"
                placeholder="YYYY-MM-DD (e.g. 2012-05-15)"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-[#FFD76A] to-[#F4B942] text-[#3f2203] rounded-xl font-extrabold hover:shadow-lg disabled:opacity-50 transition-all shadow-md transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-500 font-semibold">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-[#a16207] font-extrabold hover:underline">
              Sign up
            </Link>
          </div>
        </div>

        <div className="mt-6 p-4 bg-white/70 rounded-2xl border border-[#FFD76A]/25 text-sm">
          <p className="font-extrabold text-slate-700 mb-2">Demo Accounts (Name & Password):</p>
          <div className="space-y-1.5 text-slate-500 font-semibold">
            <p><span className="font-extrabold text-slate-700">Admin Name:</span> admin@demo.ailab.edu <span className="text-slate-300">/</span> admin123</p>
            <p><span className="font-extrabold text-slate-700">Ms. Johnson (Teacher):</span> teacher@demo.ailab.edu <span className="text-slate-300">/</span> teacher123</p>
            <p><span className="font-extrabold text-slate-700">Alex Student:</span> student@demo.ailab.edu <span className="text-slate-300">/</span> student123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
