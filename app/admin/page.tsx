import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main>
      <h1>Admin</h1>
      <p>Authentication and protected administration will be implemented in a later phase.</p>
    </main>
  );
}
