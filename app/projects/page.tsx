import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { ContentContainer, PageIntro } from "@/components/layout/page-layout";

export const metadata: Metadata = { title: "Projects and Activities" };

export default function ProjectsPage() {
  return (
    <PublicShell>
      <PageIntro eyebrow="Our Work" title="Projects and Activities" />
      <ContentContainer>
        <p className="text-slate-700">
          Published projects and activities will appear here.
        </p>
      </ContentContainer>
    </PublicShell>
  );
}
