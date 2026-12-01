/** Only this account may access /admin. */
export const ADMIN_EMAIL = "admin@stdalfour.ae";

export function isAllowedAdminEmail(email: string | null | undefined) {
  return (email || "").trim().toLowerCase() === ADMIN_EMAIL;
}
