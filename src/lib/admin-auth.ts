export type AdminRole = "SUPER_ADMIN" | "EDITOR" | "VIEWER";

export type AdminView = {
  id: number;
  email: string;
  name: string;
  role: AdminRole;
  canRead: boolean;
  canWrite: boolean;
  canDelete: boolean;
  isSuspended: boolean;
  sessionVersion: number;
};
