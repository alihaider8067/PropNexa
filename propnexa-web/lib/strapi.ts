import { NEXT_PUBLIC_STRAPI_URL } from "./utils";
import type { City, Property, Setting } from "@/interface";
export const instant = false;
async function fetchList<T>(path: string): Promise<T[]> {
  const token = process.env.STRAPI_API_TOKEN;

  try {
    const res = await fetch(`${NEXT_PUBLIC_STRAPI_URL}/api${path}`, {
      cache: "no-store",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });

    if (!res.ok) {
      console.error(`Strapi ${res.status}: ${path}`); 
      return [];
    }

    return (await res.json()).data ?? [];
  } catch (error) {
    console.error(error);
    return [];
  }
}

export function getFeaturedProperties() {
  return fetchList<Property>(
    "/properties?populate[city]=true&populate[images]=true&populate[address]=true" +
      "&filters[listingStatus][$eq]=approved" +
      "&sort=createdAt:desc&pagination[pageSize]=6"
  );
}

export async function getSetting(): Promise<Setting | null> {
  const token = process.env.STRAPI_API_TOKEN;
  try {
    const res = await fetch(
      `${NEXT_PUBLIC_STRAPI_URL}/api/setting?populate[logo]=true&populate[navLinks]=true`,
      {
        cache: "no-store",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }
    );
    return res.ok ? (await res.json()).data : null;
  } catch {
    return null;
  }
}

export function getCities() {
  return fetchList<City>("/cities?sort=name");
}