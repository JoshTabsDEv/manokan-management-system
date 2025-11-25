import { getServerSession } from "next-auth/next";
import type { Session } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getChickens } from "@/lib/chickens";
import LoginCard from "@/components/LoginCard";
import AdminPanel from "@/components/AdminPanel";
import UserDashboard from "@/components/UserDashboard";
import DashboardHeader from "@/components/DashboardHeader";

export default async function Home() {
  const session = (await getServerSession(authOptions)) as Session | null;

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-16">
        <LoginCard />
      </main>
    );
  }

  const chickens = await getChickens();

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <DashboardHeader
          userName={session.user?.name}
          role={session.user?.role}
        />
        {session.user?.role === "admin" ? (
          <AdminPanel chickens={chickens} />
        ) : (
          <UserDashboard chickens={chickens} />
        )}
      </div>
    </main>
  );
}
