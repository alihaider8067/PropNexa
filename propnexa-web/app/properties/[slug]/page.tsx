import { notFound } from "next/navigation";
import { NEXT_PUBLIC_STRAPI_URL } from "@/lib/utils";
import { getPropertyById, getWhatsapp } from "@/lib/properties";

export const instant = false;

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [p, whatsapp] = await Promise.all([getPropertyById(slug), getWhatsapp()]);
  if (!p) notFound();

  const [main, ...rest] = p.images ?? [];
  const facts = [
    ["Type", p.purpose],
    ["Area", p.areaSize && `${p.areaSize} ${p.areaUnit}`],
    ["Bedrooms", p.bedrooms],
    ["Bathrooms", p.bathrooms],
  ].filter(([, value]) => value);
  const message = encodeURIComponent(`I am interested in: ${p.title}`);

  return (
    <main className="bg-white text-neutral-900">
      <div className="mx-auto max-w-6xl px-4 py-10">
        {main && (
          <img src={`${NEXT_PUBLIC_STRAPI_URL}${main.url}`} alt={p.title}
            className="aspect-[16/9] w-full rounded-lg object-cover" />
        )}
        {rest.length > 0 && (
          <div className="mt-3 grid grid-cols-3 gap-3 md:grid-cols-5">
            {rest.map((img) => (
              <a key={img.url} href={`${NEXT_PUBLIC_STRAPI_URL}${img.url}`} target="_blank">
                <img src={`${NEXT_PUBLIC_STRAPI_URL}${img.url}`} alt={p.title}
                  className="aspect-[4/3] w-full rounded-md object-cover" />
              </a>
            ))}
          </div>
        )}

        <div className="mt-8 grid gap-10 md:grid-cols-[2fr_1fr]">
          <div>
            <h1 className="text-3xl font-bold">{p.title}</h1>
            <p className="mt-1 text-neutral-600">
              {[p.address?.area, p.city?.name].filter(Boolean).join(", ")}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-y py-5 sm:grid-cols-4">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-neutral-600">{label}</dt>
                  <dd className="font-semibold capitalize">{value}</dd>
                </div>
              ))}
            </dl>

            {p.description && (
              <p className="mt-6 whitespace-pre-line leading-relaxed">{p.description}</p>
            )}
          </div>

          <aside className="h-fit rounded-lg border p-5">
            <p className="text-2xl font-extrabold text-[#3b3c98]">
              PKR {Number(p.price).toLocaleString("en-PK")}
              {p.purpose === "rent" && " per month"}
            </p>
            {whatsapp && (
              <a href={`https://wa.me/${whatsapp}?text=${message}`} target="_blank"
                className="mt-4 block rounded-md bg-[#3b3c98] py-3 text-center font-semibold text-white">
                Message us on WhatsApp
              </a>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}