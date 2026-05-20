import { useState } from "react";
import { Moon, Sun } from "lucide-react";

import { useMockBackend } from "../config/env";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { resetLeadsData } from "../services/localLeadStore";

function SettingsPage() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const mock = useMockBackend();
  const [msg, setMsg] = useState("");

  const resetDemo = () => {
    if (!mock) {
      setMsg(
        "Demo reset is only available when VITE_USE_MOCK=true."
      );
      return;
    }
    if (
      !window.confirm(
        "Reset all demo leads to the original sample data?"
      )
    ) {
      return;
    }
    resetLeadsData();
    window.location.reload();
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-primary md:text-3xl">
          Settings
        </h1>
        <p className="mt-1 text-muted">
          Account, appearance, and data preferences.
        </p>
      </div>

      <div className="panel-surface space-y-4 rounded-2xl border p-6">
        <h2 className="text-lg font-semibold text-primary">
          Appearance
        </h2>
        <p className="text-sm text-muted">
          Toggle between dark and light dashboard themes.
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
              theme === "dark"
                ? "border-indigo-500 bg-indigo-600/20 text-primary"
                : "border-[var(--border)] text-muted"
            }`}
          >
            <Moon className="h-4 w-4" />
            Dark
          </button>
          <button
            type="button"
            onClick={() => setTheme("light")}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
              theme === "light"
                ? "border-indigo-500 bg-indigo-600/20 text-primary"
                : "border-[var(--border)] text-muted"
            }`}
          >
            <Sun className="h-4 w-4" />
            Light
          </button>
        </div>
      </div>

      <div className="panel-surface space-y-4 rounded-2xl border p-6">
        <h2 className="text-lg font-semibold text-primary">
          Profile
        </h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Name</dt>
            <dd className="text-primary">{user?.name ?? "—"}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Email</dt>
            <dd className="text-primary">{user?.email ?? "—"}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Role</dt>
            <dd className="capitalize text-primary">
              {user?.role ?? "—"}
            </dd>
          </div>
        </dl>
      </div>

      <div className="panel-surface space-y-4 rounded-2xl border p-6">
        <h2 className="text-lg font-semibold text-primary">
          Data
        </h2>
        <p className="text-sm text-muted">
          {mock
            ? "Demo mode: leads are stored in this browser."
            : "Connected to MongoDB via the REST API."}
        </p>
        <button
          type="button"
          onClick={resetDemo}
          className="rounded-xl border border-amber-500/40 px-4 py-3 text-sm font-medium text-amber-600 dark:text-amber-300"
        >
          Reset demo leads
        </button>
        {msg ? <p className="text-sm text-muted">{msg}</p> : null}
      </div>
    </div>
  );
}

export default SettingsPage;
