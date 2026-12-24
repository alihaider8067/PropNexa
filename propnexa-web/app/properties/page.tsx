import PropertyCard from "@/components/general/propertycard";
import { getProperties, type Filters } from "@/lib/properties";
import { getCities } from "@/lib/strapi";

export const instant = false;

const field = "w-full rounded-md border border-neutral-300 bg-white px-3 py-2";

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<Filters>;
}) {
  const filters = await searchParams;
  const [properties, cities] = await Promise.all([
    getProperties(filters),
    getCities(),
  ]);

  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="justify-center text-center text-3xl font-bold">Properties</h1>

        <form key={JSON.stringify(filters)} className="mt-10 grid gap-3 md:grid-cols-4">
          <select name="purpose" aria-label="Purpose" defaultValue={filters.purpose ?? ""} className={field}>
            <option value="">Sale and rent</option>
            <option value="sale">Sale</option>
            <option value="rent">Rent</option>
          </select>
          <select name="city" aria-label="City" defaultValue={filters.city ?? ""} className={field}>
            <option value="">All cities</option>
            {cities.map((c) => (
              <option key={c.documentId} value={c.slug}>{c.name}</option>
            ))}
          </select>
          <select name="type" aria-label="Property type" defaultValue={filters.type ?? ""} className={field}>
            <option value="">All types</option>
            <option value="house">House</option>
            <option value="flat">Flat</option>
            <option value="plot">Plot</option>
            <option value="commercial">Commercial</option>
          </select>
          <button className="rounded-md bg-[#3b3c98] px-4 py-2 font-semibold text-white">
            Search properties
          </button>
        </form>

        {properties.length === 0 ? (
          <p className="mt-8 text-neutral-600">
            No properties match. Try another city or type.
          </p>
        ) : (
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((p) => (
              <PropertyCard key={p.documentId} property={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}