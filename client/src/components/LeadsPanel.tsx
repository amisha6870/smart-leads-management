import { useState, type ReactNode } from "react";
import {
  ArrowDownUp,
  Calendar,
  Download,
  Search,
} from "lucide-react";

import LeadsTable from "./LeadsTable";
import Pagination from "./Pagination";
import { Modal } from "./Modal";
import type { Lead, LeadSort } from "../types/lead";
import {
  deleteLead,
  exportLeadsCsv,
  getLeadById,
  updateLead,
} from "../services/leads";
import { useAuth } from "../context/AuthContext";
import { canDeleteLeads } from "../utils/roles";
import {
  validateLeadForm,
  type FieldErrors,
} from "../utils/validation";

interface BoardProps {
  leads: Lead[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  search: string;
  debouncedSearch: string;
  setSearch: (v: string) => void;
  status: string;
  setStatus: (v: string) => void;
  source: string;
  setSource: (v: string) => void;
  date: string;
  setDate: (v: string) => void;
  sort: LeadSort;
  setSort: (v: LeadSort) => void;
  page: number;
  setPage: (p: number) => void;
  totalPages: number;
  total: number;
  pageSize: number;
}

export default function LeadsPanel({
  leads,
  loading,
  error,
  refetch,
  search,
  debouncedSearch,
  setSearch,
  status,
  setStatus,
  source,
  setSource,
  date,
  setDate,
  sort,
  setSort,
  page,
  setPage,
  totalPages,
  total,
  pageSize,
}: BoardProps) {
  const { user } = useAuth();
  const allowDelete = canDeleteLeads(user?.role);

  const [viewLead, setViewLead] = useState<Lead | null>(
    null
  );
  const [viewLoading, setViewLoading] =
    useState(false);
  const [viewError, setViewError] = useState<
    string | null
  >(null);

  const [editLead, setEditLead] = useState<Lead | null>(
    null
  );
  const [busy, setBusy] = useState(false);
  const [exporting, setExporting] =
    useState(false);
  const [actionError, setActionError] = useState<
    string | null
  >(null);

  const openView = async (lead: Lead) => {
    setViewLead(lead);
    setViewError(null);
    setViewLoading(true);
    try {
      const full = await getLeadById(lead._id);
      setViewLead(full);
    } catch {
      setViewError(
        "Could not load lead details from the server."
      );
    } finally {
      setViewLoading(false);
    }
  };

  const runExport = async () => {
    try {
      setExporting(true);
      setActionError(null);
      const blob = await exportLeadsCsv({
        q: debouncedSearch,
        status,
        source,
        date,
        sort,
      });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "leads.csv";
      link.click();
      URL.revokeObjectURL(link.href);
    } catch (e) {
      console.error(e);
      setActionError(
        "Export failed. Ensure you are signed in and the API is running."
      );
    } finally {
      setExporting(false);
    }
  };

  const handleSaveEdit = async (form: {
    name: string;
    email: string;
    status: Lead["status"];
    source: Lead["source"];
  }) => {
    if (!editLead) return;
    const fieldErrors = validateLeadForm(form);
    if (Object.keys(fieldErrors).length > 0) {
      return fieldErrors;
    }
    try {
      setBusy(true);
      setActionError(null);
      await updateLead(editLead._id, form);
      setEditLead(null);
      await refetch();
    } catch (e) {
      console.error(e);
      setActionError("Could not update lead.");
    } finally {
      setBusy(false);
    }
    return {};
  };

  const handleDelete = async () => {
    if (!editLead || !allowDelete) return;
    if (
      !window.confirm(
        `Delete ${editLead.name}? This cannot be undone.`
      )
    ) {
      return;
    }
    try {
      setBusy(true);
      setActionError(null);
      await deleteLead(editLead._id);
      setEditLead(null);
      await refetch();
    } catch (e) {
      console.error(e);
      setActionError(
        "Could not delete lead. Admin role is required."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="panel-surface rounded-2xl border p-4 md:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:flex-wrap">
          <div className="relative min-w-[200px] flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-300/70"
              aria-hidden
            />
            <input
              type="search"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="input-field w-full py-3 pl-11 pr-4"
            />
          </div>

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="input-field min-w-[140px] py-3"
          >
            <option value="">All Status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="lost">Lost</option>
          </select>

          <select
            value={source}
            onChange={(e) =>
              setSource(e.target.value)
            }
            className="input-field min-w-[140px] py-3"
          >
            <option value="">All Sources</option>
            <option value="website">Website</option>
            <option value="instagram">Instagram</option>
            <option value="referral">Referral</option>
          </select>

          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as LeadSort)
            }
            className="input-field min-w-[150px] py-3"
            aria-label="Sort leads"
          >
            <option value="latest">Latest first</option>
            <option value="oldest">Oldest first</option>
          </select>

          <div className="relative min-w-[160px]">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-300/70" />
            <input
              type="date"
              value={date}
              onChange={(e) =>
                setDate(e.target.value)
              }
              className="input-field w-full cursor-pointer py-3 pl-10 pr-3 [color-scheme:dark]"
            />
          </div>

          <button
            type="button"
            onClick={() => void runExport()}
            disabled={exporting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60 lg:ml-auto"
          >
            <ArrowDownUp className="h-4 w-4 opacity-80" />
            <Download className="h-4 w-4" />
            {exporting ? "Exporting…" : "Export CSV"}
          </button>
        </div>
      </div>

      {actionError ? (
        <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {actionError}
        </p>
      ) : null}

      <div className="mt-8">
        {loading ? (
          <div className="panel-surface rounded-2xl py-20 text-center text-muted">
            Loading leads…
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 py-16 text-center text-red-200">
            {error}
          </div>
        ) : (
          <>
            <LeadsTable
              leads={leads}
              onView={(lead) => void openView(lead)}
              onEdit={setEditLead}
            />

            <Pagination
              page={page}
              totalPages={totalPages}
              total={total}
              pageSize={pageSize}
              onPageChange={setPage}
            />
          </>
        )}
      </div>

      <Modal
        open={!!viewLead}
        title="Lead details"
        onClose={() => {
          setViewLead(null);
          setViewError(null);
        }}
      >
        {viewLoading ? (
          <p className="text-muted py-8 text-center">
            Loading details…
          </p>
        ) : viewError ? (
          <p className="text-red-300">{viewError}</p>
        ) : viewLead ? (
          <div className="space-y-3 text-sm">
            <Row label="Name" value={viewLead.name} />
            <Row label="Email" value={viewLead.email} />
            <Row label="Status" value={viewLead.status} />
            <Row label="Source" value={viewLead.source} />
            <Row
              label="Created"
              value={new Date(
                viewLead.createdAt
              ).toLocaleString()}
            />
          </div>
        ) : null}
      </Modal>

      <Modal
        open={!!editLead}
        title="Edit lead"
        size="lg"
        onClose={() => setEditLead(null)}
      >
        {editLead && (
          <EditLeadForm
            lead={editLead}
            busy={busy}
            allowDelete={allowDelete}
            onSave={handleSaveEdit}
            onDelete={handleDelete}
            onCancel={() => setEditLead(null)}
          />
        )}
      </Modal>
    </>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="detail-row flex flex-col gap-1 rounded-xl px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-muted">{label}</span>
      <span className="font-medium capitalize text-primary">
        {value}
      </span>
    </div>
  );
}

function EditLeadForm({
  lead,
  busy,
  allowDelete,
  onSave,
  onDelete,
  onCancel,
}: {
  lead: Lead;
  busy: boolean;
  allowDelete: boolean;
  onSave: (f: {
    name: string;
    email: string;
    status: Lead["status"];
    source: Lead["source"];
  }) => Promise<FieldErrors | void>;
  onDelete: () => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(lead.name);
  const [email, setEmail] = useState(lead.email);
  const [status, setStatus] = useState<Lead["status"]>(
    lead.status
  );
  const [source, setSource] = useState<Lead["source"]>(
    lead.source
  );
  const [errors, setErrors] = useState<FieldErrors>({});

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next = await onSave({
      name,
      email,
      status,
      source,
    });
    if (next) setErrors(next);
    else setErrors({});
  };

  return (
    <form className="space-y-4" onSubmit={(e) => void submit(e)}>
      <Field
        label="Name"
        error={errors.name}
        input={
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field mt-1 w-full"
          />
        }
      />
      <Field
        label="Email"
        error={errors.email}
        input={
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-field mt-1 w-full"
          />
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-muted">
          Status
          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as Lead["status"])
            }
            className="input-field mt-1 w-full"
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
            className="input-field mt-1 w-full"
          >
            <option value="website">Website</option>
            <option value="instagram">Instagram</option>
            <option value="referral">Referral</option>
          </select>
        </label>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:justify-between">
        {allowDelete ? (
          <button
            type="button"
            onClick={onDelete}
            disabled={busy}
            className="rounded-xl border border-red-500/40 px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10 disabled:opacity-50"
          >
            Delete lead
          </button>
        ) : (
          <span className="text-xs text-muted self-center">
            Only admins can delete leads.
          </span>
        )}
        <div className="flex gap-3 sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-medium text-muted hover:bg-[var(--surface-hover)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={busy}
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white disabled:opacity-50"
          >
            {busy ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  input,
}: {
  label: string;
  error?: string;
  input: ReactNode;
}) {
  return (
    <label className="block text-sm text-muted">
      {label}
      {input}
      {error ? (
        <span className="mt-1 block text-xs text-red-400">
          {error}
        </span>
      ) : null}
    </label>
  );
}
