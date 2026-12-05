import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { ContentContainer, PageIntro } from "@/components/layout/page-layout";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <PublicShell>
      <PageIntro eyebrow="Get in Touch" title="Contact" />
      <ContentContainer>
        <p className="text-slate-700">
          Approved contact details and the enquiry form will appear here.
        </p>
      </ContentContainer>
    </PublicShell>
  );
}
