"use client";

import { signOut } from "next-auth/react";

type Props = {
  userName?: string | null;
  role?: "admin" | "user";
};

export default function DashboardHeader({ userName, role }: Props) {
  return (
    <header className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm text-zinc-500">Signed in as</p>
        <div className="text-lg font-semibold text-zinc-900">
          {userName ?? "Unnamed"}
        </div>
        <p className="text-sm text-zinc-500 capitalize">{role} role</p>
      </div>
      <button
        onClick={() => signOut()}
        className="inline-flex justify-center rounded-lg border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50"
      >
        Sign out
      </button>
    </header>
  );
}

