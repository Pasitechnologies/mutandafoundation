import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Mutanda Foundation – Empowered Youth, Prosperous Communities, A Greater Uganda.",
};

export default function HomePage() {
  return (
    <PublicShell>
      <main id="main-content">
        <section className="relative overflow-hidden bg-[var(--navy-950)] text-white">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[var(--gold-300)]">
                Mutanda Foundation
              </p>
              <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
                Empowered Youth, Prosperous Communities, A Greater Uganda.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">
                Learn about Mutanda Foundation, its work, updates, publications,
                and ways to connect.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="min-h-11 rounded-md bg-[var(--gold-500)] px-5 py-3 text-sm font-bold text-[var(--navy-950)]"
                >
                  About the Foundation
                </Link>
                <Link
                  href="/projects"
                  className="min-h-11 rounded-md border border-white px-5 py-3 text-sm font-bold text-white"
                >
                  Explore Projects
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-[var(--navy-950)]">
            Foundation information
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              [
                "About",
                "/about",
                "Learn about the Foundation, its purpose, and leadership.",
              ],
              [
                "Projects",
                "/projects",
                "Explore approved projects and activities.",
              ],
              [
                "News & Resources",
                "/news",
                "Read updates and access published reports.",
              ],
            ].map(([title, href, description]) => (
              <Link
                key={href}
                href={href}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:border-[var(--gold-500)]"
              >
                <h3 className="text-xl font-bold text-[var(--navy-950)]">
                  {title}
                </h3>
                <p className="mt-2 leading-7 text-slate-600">{description}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
