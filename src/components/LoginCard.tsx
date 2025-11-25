"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginCard() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAdminLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const result = await signIn("admin-credentials", {
      redirect: false,
      username,
      password,
    });

    if (result?.error) {
      setError("Invalid admin credentials.");
      setIsSubmitting(false);
      return;
    }

    router.refresh();
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-semibold text-zinc-900">
        Manokan Management System
      </h1>
      <p className="mt-2 text-sm text-zinc-500">
        Sign in as admin with username <span className="font-medium">admin</span>{" "}
        and password <span className="font-medium">admin</span>, or continue
        with Google as a viewer.
      </p>

      <form onSubmit={handleAdminLogin} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="username"
            className="text-sm font-medium text-zinc-700"
          >
            Admin Username
          </label>
          <input
            id="username"
            name="username"
            required
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            placeholder="admin"
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="text-sm font-medium text-zinc-700"
          >
            Admin Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            placeholder="admin"
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-600 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Signing in..." : "Sign in as Admin"}
        </button>
      </form>

      <div className="mt-8">
        <div className="relative">
          <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-xs uppercase tracking-wide text-zinc-400">
            or
          </span>
          <div className="border-t border-dashed border-zinc-200" />
        </div>
        <button
          onClick={() => signIn("google")}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 py-2 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50"
        >
          <span>Continue with Google</span>
        </button>
      </div>
    </div>
  );
}

