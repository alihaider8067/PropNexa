import Link from "next/link";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { MdPhone, MdEmail } from "react-icons/md";

// Replace with the client's real details
const phone = "+923001234567";
const email = "info@example.com";

const columns = [
  {
    title: "Quick links",
    links: [
      { name: "Home", href: "/" },
      { name: "Properties", href: "/properties" },
      { name: "About us", href: "/about" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "For owners",
    links: [
      { name: "Add your property", href: "/add-property" },
      { name: "Login", href: "/login" },
      { name: "Privacy policy", href: "/privacy" },
      { name: "Terms and conditions", href: "/terms" },
    ],
  },
];

const socials = [
  { name: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { name: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { name: "WhatsApp", href: `https://wa.me/${phone.slice(1)}`, icon: FaWhatsapp },
  { name: "YouTube", href: "https://youtube.com", icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="text-2xl font-bold text-white">
            PropNexa
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            Ghar, flat, plot aur commercial property khareedein, bechein ya rent par lein.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-white transition hover:bg-[#3b3c98]"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="mb-4 text-lg font-semibold text-white">{column.title}</h3>
            <ul className="space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">Contact us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <MdPhone size={20} className="shrink-0" />
              <a href={`tel:${phone}`} className="hover:text-white">{phone}</a>
            </li>
            <li className="flex items-center gap-3">
              <MdEmail size={20} className="shrink-0" />
              <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-400">
        © 2026 PropNexa. All rights reserved.
      </div>
    </footer>
  );
}