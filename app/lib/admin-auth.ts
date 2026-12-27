import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "df_admin_session";
const SESSION_TOKEN_VALUE = "df_authenticated_engineering_admin";

export function getExpectedAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "";
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return token === SESSION_TOKEN_VALUE;
}

export function getAdminSessionValue(): string {
  return SESSION_TOKEN_VALUE;
}
