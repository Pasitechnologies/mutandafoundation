import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { ContentContainer, PageIntro } from "@/components/layout/page-layout";

export const metadata: Metadata = { title: "Reports and Publications" };

export default function ResourcesPage() {
  return (
    <PublicShell>
      <PageIntro eyebrow="Resources" title="Reports and Publications" />
      <ContentContainer>
        <p className="text-slate-700">
          Published reports and publications will appear here.
        </p>
      </ContentContainer>
    </PublicShell>
  );
}
