import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getStaffSession } from "@/lib/auth/session";
import { signOut } from "@/lib/auth/actions";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getStaffSession();

  if (!session) {
    redirect("/admin/sign-in");
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="font-extrabold text-[var(--navy-950)]">
              Mutanda Foundation
            </p>
            <p className="text-xs text-slate-600">{session.role} access</p>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              className="min-h-11 rounded-md border border-slate-300 px-4 text-sm font-bold"
            >
              Sign out
            </button>
          </form>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-[220px_minmax(0,1fr)] lg:px-8">
        <nav
          aria-label="Admin navigation"
          className="rounded-lg border border-slate-200 bg-white p-3"
        >
          {[
            ["Overview", "/admin"],
            ["Media", "/admin/media"],
            ["Hero settings", "/admin/settings"],
            ["Leadership", "/admin/leadership"],
            ["Projects", "/admin/projects"],
            ["News", "/admin/news"],
            ["Resources", "/admin/resources"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="block rounded-md px-3 py-3 text-sm font-bold hover:bg-slate-100"
            >
              {label}
            </Link>
          ))}
        </nav>
        <main
          id="main-content"
          className="min-w-0 rounded-lg border border-slate-200 bg-white p-5 sm:p-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
