import type { ReactNode } from "react";
import { Footer, Header } from "@/components/layout/site-shell";

export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
