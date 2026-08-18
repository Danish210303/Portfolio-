import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import { useAuth } from "../../hooks/useAuth.js";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate("/admin", { replace: true });
  }, [isAuthenticated, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-page flex min-h-screen items-center justify-center py-24">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-xl3 border border-line dark:border-line-dark bg-surface/40 dark:bg-surface-dark/40 p-8"
      >
        <div className="mb-6 flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink dark:bg-ink-dark text-base dark:text-base-dark">
            <Lock className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-lg font-semibold">Admin</p>
            <p className="text-[12.5px] text-muted dark:text-muted-dark">Contact dashboard</p>
          </div>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-muted dark:text-muted-dark">Email</span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full rounded-lg border border-line dark:border-line-dark bg-base/60 dark:bg-base-dark/60 px-3.5 py-2.5 text-[14px] outline-none focus:border-accent/50"
          />
        </label>

        <label className="mt-4 block">
          <span className="mb-1.5 block text-[13px] font-medium text-muted dark:text-muted-dark">Password</span>
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            className="w-full rounded-lg border border-line dark:border-line-dark bg-base/60 dark:bg-base-dark/60 px-3.5 py-2.5 text-[14px] outline-none focus:border-accent/50"
          />
        </label>

        {error && <p className="mt-3 text-[12.5px] text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-full bg-ink dark:bg-ink-dark px-6 py-3 text-[14px] font-medium text-base dark:text-base-dark hover:opacity-90 disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}
