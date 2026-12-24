
import About from "@/components/general/about";
import PropertyCard from "@/components/general/propertycard";
import { getCities, getFeaturedProperties } from "@/lib/strapi";
import { NEXT_PUBLIC_STRAPI_URL } from "@/lib/utils";
import { Suspense } from "react";
export const instant = false;


const field =
  "w-full rounded-md border border-neutral-300 bg-white px-3 py-3 text-neutral-900";

export default async function HomePage() {
  const [properties, cities] = await Promise.all([
    getFeaturedProperties(),
    getCities(),
  ]);

  return (
    <main className="bg-white text-neutral-900">
<section
  className=" bg-cover bg-center text-white"
  style={{
    backgroundImage:
      "linear-gradient(rgba(20,20,60,0.7), rgba(20,20,60,0.5)), url('/hero.jpg')",
  }}
>
  <div className="mx-auto max-w-6xl px-4 py-24 md:py-36">
          <h1 className=" slide-right max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl">
            Find your next home in Pakistan
          </h1>
          <p className="slide-right mt-4 max-w-xl text-lg text-indigo-100">
            Buy, rent or list a property with PropNexa.
          </p>

          <form
            action="/properties"
            className="mt-10 grid gap-3 rounded-lg bg-white p-3 md:grid-cols-4"
          >
            <select name="purpose" aria-label="Buy or rent" className={field}>
              <option value="sale">Sale</option>
              <option value="rent">Rent</option>
            </select>
            <select name="city" aria-label="City" className={field}>
              <option value="">All cities</option>
              {cities.map((c) => (
                <option key={c.documentId} value={c.slug}>{c.name}</option>
              ))}
            </select>
            <select name="type" aria-label="Property type" className={field}>
              <option value="">All types</option>
              <option value="house">House</option>
              <option value="plot">Plot</option>
              <option value="commercial">Commercial</option>
            </select>
            <button className="rounded-md bg-neutral-900 px-6 py-3 font-semibold text-white hover:bg-neutral-700">
              Search property
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold">Featured properties</h2>
        <Suspense fallback={<div className="mt-6 grid gap-6 md:grid-cols-3">Loading...</div>}>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {properties.map((p) => (
            <PropertyCard key={p.documentId} property={p} />
          ))}
        </div>
        </Suspense>
      </section>
       <About />
    </main>
  );
}