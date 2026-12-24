import AddPropertyForm from "@/components/general/propertyForm";
import { getCities } from "@/lib/strapi";

export const instant = false;

export default async function SellerPage() {
  const cities = await getCities();

  return (
    <main className="bg-neutral-50 text-neutral-900">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold">Add your property</h1>
        <p className="mt-2 text-neutral-600">
          We review every listing before it appears on the website.
        </p>
        <AddPropertyForm cities={cities} />
      </div>
    </main>
  );
}