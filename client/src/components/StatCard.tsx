import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  trendPositive?: boolean;
  icon: ReactNode;
  iconWrapClass: string;
}

function StatCard({
  title,
  value,
  trend,
  trendPositive = true,
  icon,
  iconWrapClass,
}: StatCardProps) {
  return (
    <div className="panel-surface rounded-2xl border p-6 transition hover:border-indigo-500/35">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-1 gap-4">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${iconWrapClass}`}
          >
            {icon}
          </div>
          <div className="min-w-0">
            <p className="text-sm text-muted">
              {title}
            </p>
            <h3 className="mt-1 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              {value}
            </h3>
            <p
              className={`mt-2 text-sm ${
                trendPositive
                  ? "text-emerald-400"
                  : "text-red-400"
              }`}
            >
              {trend}{" "}
              <span className="text-muted">
                from last month
              </span>
            </p>
          </div>
        </div>
        <div className="hidden h-10 w-20 shrink-0 rounded-lg bg-gradient-to-r from-transparent to-indigo-500/20 sm:block" />
      </div>
    </div>
  );
}

export default StatCard;
