import { useState } from "react";
import {
  useNavigate,
  Link,
  Navigate,
} from "react-router-dom";
import { LogIn } from "lucide-react";

import { useAuth, getAuthErrorMessage } from "../context/AuthContext";
import { AuthLayout } from "../components/AuthLayout";
import {
  validateEmail,
  validatePassword,
} from "../utils/validation";

function LoginPage() {
  const { login, token } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] =
    useState(false);

  if (token) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    if (emailErr || passErr) {
      setError(emailErr || passErr || "");
      return;
    }
    try {
      setError("");
      setLoading(true);
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to manage leads, tasks, and reports in one calm, focused dashboard."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-indigo-400 hover:text-indigo-300"
          >
            Create one
          </Link>
        </>
      }
    >
      <h2 className="text-2xl font-bold text-white">
        Sign in
      </h2>
      <p className="mt-1 text-sm text-gray-400">
        Use your work email and password.
      </p>

      <form
        className="mt-8 space-y-5"
        onSubmit={(e) => void handleSubmit(e)}
      >
        {error ? (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        ) : null}

        <label className="block text-sm text-gray-400">
          Email
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="mt-2 w-full rounded-xl border border-indigo-500/25 bg-[#070b18] px-4 py-3 text-white outline-none ring-indigo-500/30 placeholder:text-gray-600 focus:ring-2"
            placeholder="you@company.com"
          />
        </label>

        <label className="block text-sm text-gray-400">
          Password
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="mt-2 w-full rounded-xl border border-indigo-500/25 bg-[#070b18] px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500/40"
            placeholder="••••••••"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-900/40 transition hover:brightness-110 disabled:opacity-60"
        >
          <LogIn className="h-4 w-4" />
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </AuthLayout>
  );
}

export default LoginPage;
