import Link from "next/link";

export const metadata = { title: "About us | PropNexa" };

const services = [
  { title: "Buy", text: "Browse houses, flats, plots and commercial property, and contact us to arrange a visit." },
  { title: "Sell", text: "Send us your property details and photos. We review the listing before it goes live." },
  { title: "Rent", text: "Find a place to rent, or list yours so tenants can reach you through us." },
];

export default function AboutPage() {
  return (
     <section id="about">
    <main className="bg-white text-neutral-900">
      <section className="fade-up mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold">About PropNexa</h1>
          <p className="mt-4 text-lg text-neutral-600">
            We connect people who want to buy, sell or rent property in Pakistan.
          </p>

          <div className="mt-8 space-y-5">
            {services.map((s) => (
              <div key={s.title} className="border-l-4 border-[#3b3c98] pl-4">
                <h2 className="text-xl font-semibold">{s.title}</h2>
                <p className="mt-1 leading-relaxed text-neutral-600">{s.text}</p>
              </div>
            ))}
          </div>

          <Link
            href="/properties"
            className="mt-8 inline-block rounded-md bg-[#3b3c98] px-6 py-3 font-semibold text-white hover:bg-[#2f307a]"
          >
            View properties
          </Link>
        </div>

        <img
          src="/about.jpg"
          alt="A modern house"
          className="fade-up aspect-[6/4] w-full rounded-lg object-cover"
        />
      </section>
    </main>
    </section>
  );
}
