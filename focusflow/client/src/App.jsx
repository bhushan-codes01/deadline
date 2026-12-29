import { useEffect, useState } from "react";
import axios from "axios";
import { Activity, CheckCircle2, Server } from "lucide-react";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api"
});

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/health")
      .then(({ data }) => setHealth(data.data))
      .catch(() => setError("The server health check is unavailable."));
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-12">
        <section className="w-full rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
          <div className="mb-8 flex items-center gap-3">
            <Activity className="h-8 w-8 text-indigo-400" aria-hidden="true" />
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-indigo-300">
                FocusFlow
              </p>
              <h1 className="text-3xl font-semibold">Project foundation</h1>
            </div>
          </div>

          {health ? (
            <div className="rounded-xl border border-emerald-800 bg-emerald-950/40 p-5">
              <div className="flex items-center gap-2 font-medium text-emerald-300">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                API is healthy
              </div>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-slate-400">Status</dt>
                  <dd>{health.status}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Uptime</dt>
                  <dd>{Math.round(health.uptime)} seconds</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Checked</dt>
                  <dd>{new Date(health.timestamp).toLocaleTimeString()}</dd>
                </div>
              </dl>
            </div>
          ) : error ? (
            <div role="alert" className="rounded-xl border border-red-800 bg-red-950/40 p-5">
              <div className="flex items-center gap-2 text-red-300">
                <Server className="h-5 w-5" aria-hidden="true" />
                {error}
              </div>
            </div>
          ) : (
            <p className="text-slate-300">Checking server health...</p>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;
