import Link from "next/link";
import { FaBath, FaBed, FaRulerCombined } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { NEXT_PUBLIC_STRAPI_URL } from "@/lib/utils";
import type { Property } from "@/interface";

function formatPrice(price: string) {
  const n = Number(price);
  if (n >= 10_000_000) return `PKR ${+(n / 10_000_000).toFixed(2)} crore`;
  if (n >= 100_000) return `PKR ${+(n / 100_000).toFixed(2)} lakh`;
  return `PKR ${n.toLocaleString("en-PK")}`;
}

export default function PropertyCard({ property: p }: { property: Property }) {
  const location = [p.address?.area, p.city?.name].filter(Boolean).join(", ");
  const facts = [
    { icon: FaRulerCombined, text: p.areaSize && `${p.areaSize} ${p.areaUnit}` },
    { icon: FaBed, text: p.bedrooms && `${p.bedrooms} beds` },
    { icon: FaBath, text: p.bathrooms && `${p.bathrooms} baths` },
  ].filter((f) => f.text);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        {p.images?.[0] ? (
          <img
            src={`${NEXT_PUBLIC_STRAPI_URL}${p.images[0].url}`}
            alt={p.title}
            className="aspect-[4/3] w-full object-cover"
          />
        ) : (
          <div className="aspect-[4/3] bg-neutral-100" />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-[#3b3c98] px-3 py-1 text-xs font-semibold text-white">
          For {p.purpose === "rent" ? "Rent" : "Sale"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-2xl font-extrabold text-[#3b3c98]">
          {formatPrice(p.price)}
          {p.purpose === "rent" && <span className="text-sm font-medium"> / month</span>}
        </p>
        <h3 className="mt-1 text-lg font-semibold text-neutral-900">{p.title}</h3>
        {location && (
          <p className="mt-1 flex items-center gap-1 text-sm text-neutral-600">
            <MdLocationOn /> {location}
          </p>
        )}

        <ul className="my-4 flex flex-wrap gap-4 border-t pt-4 text-sm text-neutral-700">
          {facts.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2">
              <Icon className="text-[#3b3c98]" /> {text}
            </li>
          ))}
        </ul>

        <Link
          href={`/properties/${p.slug}`}
          className="mt-auto block rounded-lg bg-[#3b3c98] py-2.5 text-center font-semibold text-white transition hover:bg-[#2f307a]"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}