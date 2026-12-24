import { NEXT_PUBLIC_STRAPI_URL } from "@/lib/utils";
import type { Property } from "@/interface";

export type PropertyDetail = Property & { description: string | null };

const POPULATE =
  "populate[city]=true&populate[images]=true&populate[address]=true";

async function get(path: string) {
  const token = process.env.STRAPI_API_TOKEN;
  const res = await fetch(`${NEXT_PUBLIC_STRAPI_URL}/api${path}`, {
    cache: "no-store",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) throw new Error(`Strapi ${res.status}: ${path}`);
  return (await res.json()).data;
}

export type Filters = { purpose?: string; city?: string; type?: string };

export function getProperties({ purpose, city, type }: Filters) {
  const q = new URLSearchParams("filters[listingStatus][$eq]=approved");
  if (purpose) q.set("filters[purpose][$eq]", purpose);
  if (city) q.set("filters[city][slug][$eq]", city);
  if (type) q.set("filters[propertyType][$eq]", type);
  return get(
    `/properties?${q}&${POPULATE}&sort=createdAt:desc&pagination[pageSize]=24`
  ) as Promise<Property[]>;
}

export async function getPropertyById(slug: string) {
  const data: PropertyDetail[] = await get(
    `/properties?filters[slug][$eq]=${encodeURIComponent(slug)}` +
      `&filters[listingStatus][$eq]=approved&${POPULATE}`
  );
  return data[0] ?? null;
}

export async function getWhatsapp(): Promise<string | null> {
  const data = await get("/setting");
  return data?.whatsapp?.replace(/\D/g, "") || null;
}