export type UserRole = "admin" | "sales";

export function isAdmin(role?: string | null): boolean {
  return role === "admin";
}

export function canDeleteLeads(role?: string | null): boolean {
  return isAdmin(role);
}

export function canManageUsers(role?: string | null): boolean {
  return isAdmin(role);
}
