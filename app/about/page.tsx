import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { ContentContainer, PageIntro } from "@/components/layout/page-layout";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Mutanda Foundation, leadership, governance, vision, mission, and values.",
};

export default function AboutPage() {
  return (
    <PublicShell>
      <PageIntro eyebrow="Our Foundation" title="About Us" />
      <ContentContainer>
        <p className="lead text-slate-700">
          Approved history, mission, vision, values, leadership, and governance
          information will appear here.
        </p>
      </ContentContainer>
    </PublicShell>
  );
}
