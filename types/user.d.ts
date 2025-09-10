export type ExtendedUser = {
  name?: string | null;
  email?: string | null;
  role?: "submitter" | "moderator" | "admin";
};
