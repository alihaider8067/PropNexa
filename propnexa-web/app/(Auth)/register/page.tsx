
"use client";

import { useActionState, useState, useEffect } from "react";
import Link from "next/link";
import { register } from "@/lib/auth";
import type { InputFieldProps } from "@/interface";
import {
  useRouter
} from "next/navigation";
import {
  MdPerson,
  MdAlternateEmail,
  MdEmail,
  MdLock,
  MdVisibility,
  MdVisibilityOff,
} from "react-icons/md";


function InputField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  icon,
  rightElement,
}: InputFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </span>

        <input
          id={id}
          name={id}
          required
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-10 text-gray-900 outline-none focus:border-[#3b3c98] focus:ring-2 focus:ring-indigo-200"
        />

        {rightElement}
      </div>
    </div>
  );
}

export default function RegisterPage() {
  const [state, action, pending] = useActionState(register, {
    ok: false,
    message: "",
  });

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  useEffect(() => {
  if (state?.ok) {
    router.push("/login");
  }
}, [state?.ok, router]);
  const eyeButton = (
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      aria-label="Show or hide password"
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
    >
      {showPassword ? (
        <MdVisibilityOff size={20} />
      ) : (
        <MdVisibility size={20} />
      )}
    </button>
  );

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-center text-3xl font-bold text-gray-900">
          Welcome to PropNexa
        </h1>

        <p className="mt-2 text-center text-sm text-gray-500">
          Create your account
        </p>

        <form action={action} className="mt-8 space-y-5">
          <InputField
            id="fullName"
            label="Full Name"
            value={fullName}
            onChange={setFullName}
            placeholder="Ali Khan"
            icon={<MdPerson size={20} />}
          />

          <InputField
            id="username"
            label="Username"
            value={username}
            onChange={setUsername}
            placeholder="ali_khan"
            icon={<MdAlternateEmail size={20} />}
          />

          <InputField
            id="email"
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
            icon={<MdEmail size={20} />}
          />

          <InputField
            id="password"
            label="Password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={setPassword}
            placeholder="••••••••"
            icon={<MdLock size={20} />}
            rightElement={eyeButton}
          />

          <InputField
            id="confirmPassword"
            label="Confirm Password"
            type={showPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="••••••••"
            icon={<MdLock size={20} />}
          />

    {state?.message && (
  <p
    role="alert"
    className={`rounded-lg px-3 py-2 text-sm ${
      state.ok
        ? "bg-green-50 text-green-600"
        : "bg-red-50 text-red-600"
    }`}
  >
    {state.message}
  </p>
)}

          <button
            disabled={pending}
            type="submit"
            className="w-full rounded-lg bg-[#3b3c98] py-2.5 font-medium text-white transition hover:bg-[#2f307a] disabled:opacity-60"
          >
            {pending ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-[#3b3c98] hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
