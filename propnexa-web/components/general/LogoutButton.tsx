"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { logout } from "@/lib/auth";
import Link from "next/dist/client/link";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await logout();
    toast.success("Logout successful");
    router.push("/login");
  }

  return (
    <>
      <Link
        href="/Seller"
        className={buttonVariants({ className: "bg-[#3b3c98] text-white hover:bg-[#2e2f7a]" })}
      >
        Add Property
      </Link>
      <Button onClick={handleLogout} variant="secondary">
        Logout
      </Button>
    </>
  );

}