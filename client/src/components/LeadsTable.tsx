import type { Lead } from "../types/lead";
import {
  Eye,
  Globe,
  AtSign,
  Pencil,
  Users,
} from "lucide-react";

interface Props {
  leads: Lead[];
  onView: (lead: Lead) => void;
  onEdit: (lead: Lead) => void;
}

const statusClass: Record<
  Lead["status"],
  string
> = {
  new: "border-sky-500/35 bg-sky-500/15 text-sky-300",
  contacted:
    "border-amber-500/35 bg-amber-500/15 text-amber-300",
  qualified:
    "border-emerald-500/35 bg-emerald-500/15 text-emerald-300",
  lost: "border-red-500/35 bg-red-500/15 text-red-300",
};

function SourceCell({
  source,
}: {
  source: Lead["source"];
}) {
  const icon =
    source === "website" ? (
      <Globe className="h-4 w-4 text-cyan-400" />
    ) : source === "instagram" ? (
      <AtSign className="h-4 w-4 text-pink-400" />
    ) : (
      <Users className="h-4 w-4 text-violet-400" />
    );
  const label =
    source === "website"
      ? "Website"
      : source === "instagram"
        ? "Instagram"
        : "Referral";
  return (
    <div className="flex items-center gap-2 capitalize">
      {icon}
      <span>{label}</span>
    </div>
  );
}

function LeadsTable({ leads, onView, onEdit }: Props) {
  if (leads.length === 0) {
    return (
      <div className="rounded-2xl border border-indigo-500/20 bg-[#0a0f22]/90 p-12 text-center text-gray-400">
        No leads match your filters.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-indigo-500/20 bg-[#0a0f22]/90 shadow-[0_0_30px_rgba(15,23,42,0.45)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-indigo-500/15 bg-indigo-950/30">
            <tr className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Source</th>
              <th className="px-6 py-4">Created At</th>
              <th className="px-6 py-4 text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr
                key={lead._id}
                className="border-t border-white/5 transition-colors hover:bg-indigo-500/5"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-xs font-bold text-white">
                      {lead.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <span className="font-medium text-white">
                      {lead.name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-300">
                  {lead.email}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-lg border px-3 py-1 text-xs font-semibold capitalize ${statusClass[lead.status]}`}
                  >
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-300">
                  <SourceCell source={lead.source} />
                </td>
                <td className="px-6 py-4 text-gray-400">
                  {new Date(
                    lead.createdAt
                  ).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <button
                      type="button"
                      title="View"
                      onClick={() => onView(lead)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/50 text-indigo-300 transition hover:bg-indigo-500/15"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      type="button"
                      title="Edit"
                      onClick={() => onEdit(lead)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/50 text-indigo-300 transition hover:bg-indigo-500/15"
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeadsTable;
