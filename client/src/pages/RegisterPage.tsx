import { useState } from "react";
import {
  useNavigate,
  Link,
  Navigate,
} from "react-router-dom";
import { UserPlus } from "lucide-react";

import { useAuth, getAuthErrorMessage } from "../context/AuthContext";
import { AuthLayout } from "../components/AuthLayout";
import {
  validateEmail,
  validateName,
  validatePassword,
} from "../utils/validation";

function RegisterPage() {
  const { register, token } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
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
    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    if (nameErr || emailErr || passErr) {
      setError(nameErr || emailErr || passErr || "");
      return;
    }
    try {
      setError("");
      setLoading(true);
      await register(name, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your workspace"
      subtitle="Spin up Smart Leads in seconds—dark-first UI, pipeline clarity, and exports when you need them."
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-indigo-400 hover:text-indigo-300"
          >
            Sign in
          </Link>
        </>
      }
    >
      <h2 className="text-2xl font-bold text-white">
        Register
      </h2>
      <p className="mt-1 text-sm text-gray-400">
        Start with your name and work email.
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
          Full name
          <input
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="mt-2 w-full rounded-xl border border-indigo-500/25 bg-[#070b18] px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500/40"
            placeholder="Jane Cooper"
          />
        </label>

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
            className="mt-2 w-full rounded-xl border border-indigo-500/25 bg-[#070b18] px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500/40"
            placeholder="you@company.com"
          />
        </label>

        <label className="block text-sm text-gray-400">
          Password
          <input
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="mt-2 w-full rounded-xl border border-indigo-500/25 bg-[#070b18] px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500/40"
            placeholder="At least 6 characters"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 via-violet-600 to-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:brightness-110 disabled:opacity-60"
        >
          <UserPlus className="h-4 w-4" />
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
}

export default RegisterPage;
