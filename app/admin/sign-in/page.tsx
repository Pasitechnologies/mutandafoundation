import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { signIn } from "@/lib/auth/actions";
import { getStaffSession } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Staff Sign In",
  robots: { index: false, follow: false },
};

type SignInPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const session = await getStaffSession();
  if (session) {
    redirect("/admin");
  }

  const { error } = await searchParams;

  return (
    <main
      id="main-content"
      className="mx-auto min-h-screen max-w-md px-4 py-16"
    >
      <h1 className="text-3xl font-extrabold text-[var(--navy-950)]">
        Staff sign in
      </h1>
      <p className="mt-3 text-slate-600">
        Access is limited to invited foundation staff.
      </p>

      {error ? (
        <p
          role="alert"
          className="mt-6 rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-900"
        >
          {error === "invalid"
            ? "Enter a valid email address and password."
            : error === "configuration"
              ? "Staff sign-in is not configured yet."
              : "The sign-in details are incorrect or the account is not authorised."}
        </p>
      ) : null}

      <form action={signIn} className="mt-8 space-y-5">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-bold text-slate-800"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-bold text-slate-800"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            minLength={8}
            className="mt-2 min-h-11 w-full rounded-md border border-slate-300 px-3"
          />
        </div>
        <button
          type="submit"
          className="min-h-11 w-full rounded-md bg-[var(--navy-950)] px-4 py-3 text-sm font-bold text-white"
        >
          Sign in
        </button>
      </form>
    </main>
  );
}
