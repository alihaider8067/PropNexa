"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NEXT_PUBLIC_STRAPI_URL } from "@/lib/utils";

export type AuthState = { ok: boolean; message: string } | null;

async function send(path: string, body: object, success: string): Promise<AuthState> {
  const res = await fetch(`${NEXT_PUBLIC_STRAPI_URL}/api/auth/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) {
    return { ok: false, message: data.error?.message ?? "Something went wrong" };
  }

  (await cookies()).set("jwt", data.jwt, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  return { ok: true, message: success };
}

export async function register(_: AuthState, form: FormData): Promise<AuthState> {
  const { fullName, username, email, password, confirmPassword } =
    Object.fromEntries(form);
  if (password !== confirmPassword) {
    return { ok: false, message: "Passwords do not match" };
  }
  return send("local/register", { fullName, username, email, password }, "Account created");
}

export async function login(_: AuthState, form: FormData): Promise<AuthState> {
  return send(
    "local",
    { identifier: form.get("email"), password: form.get("password") },
    "Login successful"
  );
}

export async function logout() {
  (await cookies()).delete("jwt");
  redirect("/login");
}