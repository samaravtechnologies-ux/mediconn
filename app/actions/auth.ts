"use server";

import { cookies } from "next/headers";
import { 
  verifyAdminCredentials, 
  createSessionToken, 
  verifySessionToken, 
  SESSION_COOKIE_NAME 
} from "@/lib/auth";

export async function loginAction(username: string, password: string) {
  const isValid = verifyAdminCredentials(username, password);

  if (!isValid) {
    return { 
      success: false, 
      error: "Invalid username or password. Please check your credentials." 
    };
  }

  const token = createSessionToken(username);
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60, // 7 days
  });

  return { success: true };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  return { success: true };
}

export async function getAuthStatus() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return { isAuthenticated: false };
  }

  const result = verifySessionToken(token);
  return { 
    isAuthenticated: result.valid, 
    username: result.username || null 
  };
}
