"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { login } from "@/lib/auth";

const input =
  "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 outline-none focus:border-[#3b3c98]";

export default function LoginPage() {
  const router = useRouter();
  const [state, action, pending] = useActionState(login, null);

  useEffect(() => {
    if (!state) return;
    if (state.ok) {
      toast.success(state.message);
      router.push("/");
    } else {
      toast.error(state.message);
    }
  }, [state, router]);

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-center text-3xl font-bold text-gray-900">Login to PropNexa</h1>

        <form action={action} className="mt-8 space-y-5">
          <label className="block text-sm font-medium text-gray-700">
            Email
            <input name="email" type="email" required className={input} />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Password
            <input name="password" type="password" required className={input} />
          </label>

          <button type="submit" disabled={pending}
            className="w-full rounded-lg bg-[#3b3c98] py-2.5 font-medium text-white disabled:opacity-60">
            {pending ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          No account?{" "}
          <Link href="/register" className="font-medium text-[#3b3c98] hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}