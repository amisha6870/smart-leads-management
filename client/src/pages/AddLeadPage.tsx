import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { createLead } from "../services/leads";
import type { Lead } from "../types/lead";
import {
  validateLeadForm,
  type FieldErrors,
} from "../utils/validation";

function AddLeadPage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Lead["status"]>("new");
  const [source, setSource] = useState<Lead["source"]>("website");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fieldErrors = validateLeadForm({ name, email });
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    try {
      setBusy(true);
      setSubmitError("");
      await createLead({
        name: name.trim(),
        email: email.trim(),
        status,
        source,
      });
      navigate("/dashboard/leads");
    } catch (err) {
      console.error(err);
      setSubmitError(
        "Could not create lead. Check your permissions and API connection."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <Link
        to="/dashboard/leads"
        className="inline-flex items-center gap-2 text-sm text-indigo-500 hover:text-indigo-400 dark:text-indigo-300"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to leads
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-primary md:text-3xl">
          Add lead
        </h1>
        <p className="mt-1 text-muted">
          Capture a new opportunity and track it from day one.
        </p>
      </div>

      <form
        onSubmit={(e) => void submit(e)}
        className="panel-surface space-y-5 rounded-2xl border p-6 md:p-8"
        noValidate
      >
        {submitError ? (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-200">
            {submitError}
          </p>
        ) : null}

        <label className="block text-sm text-muted">
          Full name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field mt-2 w-full"
            placeholder="Jane Cooper"
          />
          {errors.name ? (
            <span className="mt-1 block text-xs text-red-400">
              {errors.name}
            </span>
          ) : null}
        </label>

        <label className="block text-sm text-muted">
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-field mt-2 w-full"
            placeholder="jane@company.com"
          />
          {errors.email ? (
            <span className="mt-1 block text-xs text-red-400">
              {errors.email}
            </span>
          ) : null}
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm text-muted">
            Status
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as Lead["status"])
              }
              className="input-field mt-2 w-full"
            >
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
              <option value="lost">Lost</option>
            </select>
          </label>
          <label className="block text-sm text-muted">
            Source
            <select
              value={source}
              onChange={(e) =>
                setSource(e.target.value as Lead["source"])
              }
              className="input-field mt-2 w-full"
            >
              <option value="website">Website</option>
              <option value="instagram">Instagram</option>
              <option value="referral">Referral</option>
            </select>
          </label>
        </div>

        <div className="flex flex-col-reverse gap-3 pt-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate("/dashboard/leads")}
            className="rounded-xl border border-[var(--border)] px-6 py-3 text-sm font-medium text-muted"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={busy}
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-3 text-sm font-semibold text-white disabled:opacity-50"
          >
            {busy ? "Saving…" : "Save lead"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddLeadPage;
