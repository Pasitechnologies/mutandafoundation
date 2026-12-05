import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { ContentContainer, PageIntro } from "@/components/layout/page-layout";

export const metadata: Metadata = { title: "News and Updates" };

export default function NewsPage() {
  return (
    <PublicShell>
      <PageIntro eyebrow="Updates" title="News and Updates" />
      <ContentContainer>
        <p className="text-slate-700">
          Published news and updates will appear here.
        </p>
      </ContentContainer>
    </PublicShell>
  );
}
