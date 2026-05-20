export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "lost";

export type LeadSort = "latest" | "oldest";

export type LeadSource =
  | "website"
  | "instagram"
  | "referral";

export interface Lead {
  _id: string;
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
  createdAt: string;
}
