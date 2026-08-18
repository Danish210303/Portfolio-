import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Search, Trash2 } from "lucide-react";
import { useAuth } from "../../hooks/useAuth.js";
import api from "../../api/client.js";

export default function Dashboard() {
  const { token, user, loading, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading && !isAuthenticated) navigate("/admin/login", { replace: true });
  }, [loading, isAuthenticated, navigate]);

  const fetchContacts = useCallback(
    async (q = "") => {
      if (!token) return;
      setFetching(true);
      setError("");
      try {
        const res = await api.get("/contact", {
          headers: { Authorization: `Bearer ${token}` },
          params: q ? { search: q } : {},
        });
        setContacts(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load submissions");
      } finally {
        setFetching(false);
      }
    },
    [token]
  );

  useEffect(() => {
    if (token) fetchContacts();
  }, [token, fetchContacts]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    fetchContacts(search);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this submission?")) return;
    try {
      await api.delete(`/contact/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setContacts((prev) => prev.filter((c) => c._id !== id));
    } catch {
      setError("Failed to delete submission");
    }
  }

  if (loading || !isAuthenticated) return null;

  return (
    <div className="container-page min-h-screen pb-24 pt-32 sm:pt-40">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-display text-2xl font-semibold">Contact submissions</p>
          <p className="text-[13px] text-muted dark:text-muted-dark">Signed in as {user?.email}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            logout();
            navigate("/admin/login");
          }}
          className="inline-flex items-center gap-2 rounded-full border border-line dark:border-line-dark px-4 py-2 text-[13px] font-medium hover:border-accent/40"
        >
          <LogOut className="h-3.5 w-3.5" /> Logout
        </button>
      </div>

      <form onSubmit={handleSearchSubmit} className="mt-8 flex max-w-sm items-center gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted dark:text-muted-dark" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search submissions..."
            className="w-full rounded-full border border-line dark:border-line-dark bg-surface/40 dark:bg-surface-dark/40 py-2.5 pl-9 pr-4 text-[13.5px] outline-none focus:border-accent/50"
          />
        </div>
      </form>

      {error && <p className="mt-4 text-[13px] text-red-500">{error}</p>}

      <div className="mt-8 overflow-x-auto rounded-xl2 border border-line dark:border-line-dark">
        <table className="w-full min-w-[640px] text-left text-[13.5px]">
          <thead className="border-b border-line dark:border-line-dark bg-surface/40 dark:bg-surface-dark/40">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Subject</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {fetching && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted dark:text-muted-dark">
                  Loading...
                </td>
              </tr>
            )}
            {!fetching && contacts.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted dark:text-muted-dark">
                  No submissions yet.
                </td>
              </tr>
            )}
            {!fetching &&
              contacts.map((c) => (
                <tr key={c._id} className="border-b border-line dark:border-line-dark last:border-0">
                  <td className="px-4 py-3">{c.name}</td>
                  <td className="px-4 py-3">{c.email}</td>
                  <td className="max-w-[240px] truncate px-4 py-3">{c.subject}</td>
                  <td className="px-4 py-3 text-muted dark:text-muted-dark">
                    {new Date(c.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(c._id)}
                      aria-label="Delete submission"
                      className="rounded-full p-1.5 text-muted dark:text-muted-dark hover:bg-red-400/10 hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
