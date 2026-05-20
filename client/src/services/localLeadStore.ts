import type { Lead } from "../types/lead";

const STORAGE_KEY = "smart-leads:leads";

const NAMES = [
  ["Sarah Johnson", "sarah.j@acme.io"],
  ["Michael Chen", "mchen@northwind.dev"],
  ["Emma Williams", "emma.w@pixel.co"],
  ["James Rivera", "jrivera@bright.tech"],
  ["Olivia Park", "olivia.p@flowhq.com"],
  ["Daniel Brooks", "dbrooks@stacked.io"],
  ["Ava Thompson", "ava.t@launchpad.app"],
  ["Noah Garcia", "ngarcia@orbit.dev"],
  ["Mia Foster", "mia.foster@zenith.co"],
  ["Liam Patel", "lpatel@nimbus.tech"],
  ["Isabella Nguyen", "isa.nguyen@apex.io"],
  ["Ethan Wright", "ewright@pulse.app"],
  ["Charlotte Lee", "clee@vertex.dev"],
  ["Benjamin Scott", "bscott@matrix.co"],
  ["Amelia Turner", "aturner@spark.io"],
  ["Lucas Bennett", "lbennett@forge.tech"],
  ["Harper Collins", "hcollins@stride.app"],
  ["Henry Adams", "hadams@crest.dev"],
  ["Evelyn Ross", "eross@prime.co"],
  ["Jack Morgan", "jmorgan@delta.io"],
];

const statuses: Lead["status"][] = [
  "new",
  "contacted",
  "qualified",
  "lost",
];

const sources: Lead["source"][] = [
  "website",
  "instagram",
  "referral",
];

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(10 + (n % 8), (n * 7) % 60, 0, 0);
  return d.toISOString();
}

function seedLeads(): Lead[] {
  return NAMES.map(([name, email], i) => ({
    _id: `seed-${i + 1}`,
    name,
    email,
    status: statuses[i % statuses.length],
    source: sources[i % sources.length],
    createdAt: daysAgo(i + 1),
  }));
}

function read(): Lead[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = seedLeads();
      write(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as Lead[];
    return Array.isArray(parsed) ? parsed : seedLeads();
  } catch {
    const initial = seedLeads();
    write(initial);
    return initial;
  }
}

function write(leads: Lead[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

function matchesDate(iso: string, ymd: string): boolean {
  if (!ymd) return true;
  return iso.slice(0, 10) === ymd;
}

export interface LeadQuery {
  q?: string;
  status?: string;
  source?: string;
  page?: number;
  limit?: number;
  sort?: string;
  date?: string;
}

export function queryLeads(params: LeadQuery): {
  data: Lead[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
} {
  const limit = Math.min(params.limit ?? 5, 50);
  const page = Math.max(params.page ?? 1, 1);
  const q = (params.q ?? "").trim().toLowerCase();
  const status = params.status ?? "";
  const source = params.source ?? "";
  const date = params.date ?? "";

  let list = read().filter((lead) => {
    if (status && lead.status !== status) return false;
    if (source && lead.source !== source) return false;
    if (!matchesDate(lead.createdAt, date)) return false;
    if (q) {
      const hay = `${lead.name} ${lead.email}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  list = [...list].sort((a, b) => {
    if (params.sort === "oldest") {
      return (
        new Date(a.createdAt).getTime() -
        new Date(b.createdAt).getTime()
      );
    }
    return (
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
    );
  });

  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;
  const data = list.slice(start, start + limit);

  return {
    data,
    meta: {
      page: safePage,
      limit,
      total,
      totalPages,
    },
  };
}

/** All leads matching filters (no pagination) — for CSV export */
export function queryAllFiltered(params: Omit<LeadQuery, "page" | "limit">) {
  return queryLeads({ ...params, page: 1, limit: 99999 }).data;
}

export function getLeadById(id: string): Lead | undefined {
  return read().find((l) => l._id === id);
}

export function createLead(input: Omit<Lead, "_id" | "createdAt">): Lead {
  const leads = read();
  const lead: Lead = {
    ...input,
    _id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  write([lead, ...leads]);
  return lead;
}

export function updateLead(
  id: string,
  patch: Partial<Omit<Lead, "_id" | "createdAt">>
): Lead | null {
  const leads = read();
  const idx = leads.findIndex((l) => l._id === id);
  if (idx === -1) return null;
  const updated = { ...leads[idx], ...patch };
  leads[idx] = updated;
  write(leads);
  return updated;
}

export function deleteLead(id: string): boolean {
  const leads = read();
  const next = leads.filter((l) => l._id !== id);
  if (next.length === leads.length) return false;
  write(next);
  return true;
}

export interface DashboardStats {
  totalLeads: number;
  newLeads: number;
  qualifiedLeads: number;
  contactedLeads: number;
}

export function getDashboardStats(): DashboardStats {
  const all = read();
  return {
    totalLeads: all.length,
    newLeads: all.filter((l) => l.status === "new").length,
    qualifiedLeads: all.filter((l) => l.status === "qualified")
      .length,
    contactedLeads: all.filter(
      (l) => l.status === "contacted"
    ).length,
  };
}

export function leadsToCsv(leads: Lead[]): string {
  const header =
    "Name,Email,Status,Source,Created At";
  const rows = leads.map((l) =>
    [
      escapeCsv(l.name),
      escapeCsv(l.email),
      l.status,
      l.source,
      new Date(l.createdAt).toISOString(),
    ].join(",")
  );
  return [header, ...rows].join("\n");
}

function escapeCsv(s: string) {
  if (/[",\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

/** Clears persisted leads so the next read re-seeds (demo reset). */
export function resetLeadsData() {
  localStorage.removeItem(STORAGE_KEY);
}
