import type { ReactNode } from "react";

export function PageIntro({
  title,
  eyebrow,
}: {
  title: string;
  eyebrow?: string;
}) {
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {eyebrow ? (
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[var(--navy-800)]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-[var(--navy-950)] sm:text-5xl">
          {title}
        </h1>
      </div>
    </div>
  );
}

export function ContentContainer({ children }: { children: ReactNode }) {
  return (
    <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {children}
    </main>
  );
}
