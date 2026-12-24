"use server";

import { cookies } from "next/headers";
import { NEXT_PUBLIC_STRAPI_URL } from "@/lib/utils";

export async function addProperty(form: FormData) {
  const jwt = (await cookies()).get("jwt")?.value;
  if (!jwt) return { ok: false, message: "Please login first" };
  const headers = { Authorization: `Bearer ${jwt}` };

  // 1. images upload
  const files = new FormData();
  form.getAll("images")
    .filter((f) => f instanceof File && f.size > 0)
    .forEach((f) => files.append("files", f));

  const upload = await fetch(`${NEXT_PUBLIC_STRAPI_URL}/api/upload`, {
    method: "POST",
    headers,
    body: files,
  });
  if (!upload.ok) return { ok: false, message: `Image upload failed (${upload.status})` };
  const images = (await upload.json()).map((img: { id: number }) => img.id);

  // 2. property create
  const text = (key: string) => form.get(key)?.toString() || null;
  console.log("purpose:", JSON.stringify(form.get("purpose")));
  const res = await fetch(`${NEXT_PUBLIC_STRAPI_URL}/api/properties`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    
    body: JSON.stringify({
      data: {
        title: text("title"),
        purpose: text("purpose"),
        propertyType: text("propertyType"),
        price: text("price"),
        areaSize: text("areaSize"),
        areaUnit: text("areaUnit"),
        bedrooms: text("bedrooms"),
        bathrooms: text("bathrooms"),
        description: text("description"),
        city: text("city"),
        address: { area: text("area"), street: text("street") },
        images,
      },
    }),
  });

  if (!res.ok) {
    const { error } = await res.json();
    const details = error?.details?.errors
      ?.map((e: { path: string[]; message: string }) => `${e.path.join(".")}: ${e.message}`)
      .join(", ");
    console.log("Property error:", details ?? error);
    return { ok: false, message: details || error?.message || "Could not save property" };
  }
  return { ok: true, message: "Property sent for review" };
}