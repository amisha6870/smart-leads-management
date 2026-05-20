import api from "./api";
import { useMockBackend } from "../config/env";
import { PAGE_SIZE } from "../constants/pagination";
import * as local from "./localLeadStore";
import type { Lead, LeadSort } from "../types/lead";

export type { Lead, LeadSource, LeadStatus, LeadSort } from "../types/lead";

export interface LeadsResponse {
  data: Lead[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface ApiListResponse {
  success: boolean;
  data: Lead[];
  meta: LeadsResponse["meta"];
}

interface ApiItemResponse {
  success: boolean;
  data: Lead;
}

export interface DashboardStats {
  totalLeads: number;
  newLeads: number;
  qualifiedLeads: number;
  contactedLeads: number;
}

export async function getLeads(params: {
  status?: string;
  source?: string;
  q?: string;
  sort?: LeadSort;
  page?: number;
  limit?: number;
  date?: string;
}): Promise<LeadsResponse> {
  const limit = params.limit ?? PAGE_SIZE;

  if (useMockBackend()) {
    return Promise.resolve(
      local.queryLeads({
        status: params.status,
        source: params.source,
        q: params.q,
        sort: params.sort,
        page: params.page,
        limit,
        date: params.date,
      })
    );
  }

  const response = await api.get<ApiListResponse>(
    "/leads",
    { params: { ...params, limit } }
  );
  return {
    data: response.data.data,
    meta: response.data.meta,
  };
}

export async function getLeadById(
  id: string
): Promise<Lead> {
  if (useMockBackend()) {
    const lead = local.getLeadById(id);
    if (!lead) throw new Error("Lead not found");
    return Promise.resolve(lead);
  }

  const response = await api.get<ApiItemResponse>(
    `/leads/${id}`
  );
  return response.data.data;
}

export async function createLead(
  body: Omit<Lead, "_id" | "createdAt">
): Promise<Lead> {
  if (useMockBackend()) {
    return Promise.resolve(local.createLead(body));
  }
  const response = await api.post<ApiItemResponse>(
    "/leads",
    body
  );
  return response.data.data;
}

export async function updateLead(
  id: string,
  body: Partial<Omit<Lead, "_id" | "createdAt">>
): Promise<Lead> {
  if (useMockBackend()) {
    const updated = local.updateLead(id, body);
    if (!updated) {
      throw new Error("Lead not found");
    }
    return Promise.resolve(updated);
  }
  const response = await api.patch<ApiItemResponse>(
    `/leads/${id}`,
    body
  );
  return response.data.data;
}

export async function deleteLead(id: string): Promise<void> {
  if (useMockBackend()) {
    const ok = local.deleteLead(id);
    if (!ok) throw new Error("Lead not found");
    return;
  }
  await api.delete(`/leads/${id}`);
}

export async function getDashboardStats(): Promise<DashboardStats> {
  if (useMockBackend()) {
    return Promise.resolve(local.getDashboardStats());
  }

  const response = await api.get<{
    success: boolean;
    data: DashboardStats;
  }>("/leads/stats/summary");

  return response.data.data;
}

function csvBlobFromLocal(params: {
  q?: string;
  status?: string;
  source?: string;
  date?: string;
  sort?: LeadSort;
}): Blob {
  const rows = local.queryAllFiltered({
    q: params.q,
    status: params.status,
    source: params.source,
    date: params.date,
    sort: params.sort,
  });
  const csv = local.leadsToCsv(rows);
  return new Blob([csv], {
    type: "text/csv;charset=utf-8",
  });
}

export async function exportLeadsCsv(params: {
  q?: string;
  status?: string;
  source?: string;
  date?: string;
  sort?: LeadSort;
}): Promise<Blob> {
  if (useMockBackend()) {
    return csvBlobFromLocal(params);
  }

  const token = localStorage.getItem("token");
  const search = new URLSearchParams();
  if (params.q) search.append("q", params.q);
  if (params.status) search.append("status", params.status);
  if (params.source) search.append("source", params.source);
  if (params.date) search.append("date", params.date);
  if (params.sort) search.append("sort", params.sort);

  const base =
    import.meta.env.VITE_API_URL ?? "";
  const url = `${base}/leads/export/csv?${search.toString()}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token ?? ""}`,
    },
  });

  if (!res.ok) {
    throw new Error("Export failed");
  }

  return res.blob();
}
