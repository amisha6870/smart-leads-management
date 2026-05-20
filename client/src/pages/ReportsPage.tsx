import { useEffect, useState } from "react";

import {
  getDashboardStats,
  type DashboardStats,
} from "../services/leads";

const nf = new Intl.NumberFormat();

const empty: DashboardStats = {
  totalLeads: 0,
  newLeads: 0,
  qualifiedLeads: 0,
  contactedLeads: 0,
};

function ReportsPage() {
  const [stats, setStats] = useState<DashboardStats>(empty);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void getDashboardStats()
      .then((data) => {
        setStats(data);
        setError(null);
      })
      .catch(() => {
        setStats(empty);
        setError("Unable to load report data.");
      });
  }, []);

  const bars = [
    {
      label: "Total",
      value: stats.totalLeads,
      color: "from-indigo-500 to-violet-500",
    },
    {
      label: "New",
      value: stats.newLeads,
      color: "from-sky-500 to-cyan-500",
    },
    {
      label: "Qualified",
      value: stats.qualifiedLeads,
      color: "from-emerald-500 to-teal-500",
    },
    {
      label: "Contacted",
      value: stats.contactedLeads,
      color: "from-amber-500 to-orange-500",
    },
  ];

  const max = Math.max(1, ...bars.map((b) => b.value));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-primary md:text-3xl">
          Reports
        </h1>
        <p className="mt-1 text-muted">
          Quick snapshot of pipeline health.
        </p>
      </div>

      {error ? (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-200">
          {error}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="panel-surface rounded-2xl border p-6">
          <h2 className="text-lg font-semibold text-primary">
            Pipeline mix
          </h2>
          <div className="mt-6 space-y-5">
            {bars.map((b) => (
              <div key={b.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-muted">{b.label}</span>
                  <span className="font-medium text-primary">
                    {nf.format(b.value)}
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-black/10 dark:bg-white/5">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${b.color}`}
                    style={{
                      width: `${Math.round((b.value / max) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-surface rounded-2xl border p-6">
          <h2 className="text-lg font-semibold text-primary">
            Summary
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>
              Total records:{" "}
              <span className="text-primary">
                {nf.format(stats.totalLeads)}
              </span>
            </li>
            <li>
              New inbound:{" "}
              <span className="text-primary">
                {nf.format(stats.newLeads)}
              </span>
            </li>
            <li>
              Qualified:{" "}
              <span className="text-primary">
                {nf.format(stats.qualifiedLeads)}
              </span>
            </li>
            <li>
              Contacted:{" "}
              <span className="text-primary">
                {nf.format(stats.contactedLeads)}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ReportsPage;
