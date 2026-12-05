import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <h1 className="text-3xl font-extrabold text-[var(--navy-950)]">
        Admin overview
      </h1>
      <p className="mt-3 text-slate-600">
        Choose a content section to manage. Access is protected by staff
        authentication and role policies.
      </p>
    </>
  );
}
