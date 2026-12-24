import Link from "next/link";

import { Button,buttonVariants } from "@/components/ui/button";
import { cookies } from "next/headers";
import { logout } from "@/lib/auth";
import LogoutButton from "./LogoutButton";


const links = [
  { label: "Home", url: "/" },
  { label: "Properties", url: "/properties" },
  { label: "About", url: "#about" },
];

export default async function Navbar() {
  const isLoggedIn = (await cookies()).has("jwt");
  return (
    <header className="border-b">
     <nav className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-4 px-4 py-4 md:grid-cols-[1fr_auto_1fr]">
  <Link href="/" className="justify-self-center text-2xl font-semibold md:justify-self-start">
    Prop<span className="text-[#3b3c98]">Nexa</span>
  </Link>

  <div className="flex justify-center gap-6">
    {links.map((link) => (
      <Link
        key={link.url}
        href={link.url}
        className="text-base font-medium transition-colors hover:text-[#3b3c98]"
      >
        {link.label}
      </Link>
    ))}
  </div>

<div className="flex justify-center gap-3 md:justify-self-end">
  {isLoggedIn ? (
 <LogoutButton />
  ) : (
    <>
      <Link href="/login" className={buttonVariants()}>
        Login
      </Link>
      <Link href="/register" className={buttonVariants({ variant: "secondary" })}>
        Sign Up
      </Link>
    </>
  )}
</div>
</nav>
    </header>
  );
}