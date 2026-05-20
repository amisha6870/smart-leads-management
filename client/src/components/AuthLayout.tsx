import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Target } from "lucide-react";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-indigo-600/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-0 h-[380px] w-[380px] rounded-full bg-violet-600/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 py-12 md:flex-row md:items-center md:gap-12 lg:gap-20">
        <div className="mb-10 hidden flex-1 flex-col justify-center md:flex lg:max-w-md">
          <Link
            to="/login"
            className="mb-8 inline-flex items-center gap-3"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-lg shadow-indigo-900/50">
              <Target className="h-7 w-7 text-white" />
            </span>
            <span>
              <span className="block text-xl font-bold tracking-tight">
                Smart Leads
              </span>
              <span className="text-sm text-gray-400">
                Lead Management System
              </span>
            </span>
          </Link>
          <h1 className="text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-lg text-gray-400">
            {subtitle}
          </p>
          <div className="mt-10 rounded-3xl border border-indigo-500/20 bg-[#0a0f22]/60 p-6 backdrop-blur-sm">
            <div className="flex gap-3">
              <div className="h-10 w-10 rounded-full bg-emerald-500/20" />
              <div className="h-10 w-10 rounded-full bg-sky-500/20" />
              <div className="h-10 w-10 rounded-full bg-amber-500/20" />
            </div>
            <p className="mt-4 text-sm text-gray-400">
              Track every touchpoint, qualify faster,
              and close with confidence—all in one
              sleek workspace.
            </p>
          </div>
        </div>

        <div className="w-full flex-1 md:max-w-md">
          <div className="mb-6 flex items-center gap-3 md:hidden">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600">
              <Target className="h-6 w-6 text-white" />
            </span>
            <span className="text-lg font-bold">
              Smart Leads
            </span>
          </div>

          <div className="rounded-3xl border border-indigo-500/25 bg-[#0c1024]/80 p-8 shadow-[0_0_60px_rgba(99,102,241,0.12)] backdrop-blur-xl">
            {children}
            <div className="mt-8 text-center text-sm text-gray-400">
              {footer}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
