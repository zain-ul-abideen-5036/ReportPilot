import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { Brand } from "./Brand";

/** A plain reading page in the landing page's type, with a way back. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="lp min-h-dvh px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-[680px]">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="ReportPilot home" className="nav-link rounded-lg"><Brand /></Link>
          <Link href="/" className="btn btn-secondary button-sm"><ArrowLeft size={16} aria-hidden />Back to home</Link>
        </div>
        <main id="main" className="mt-16">
          <h1 className="heading-3">{title}</h1>
          <p className="caption-5 mt-2 text-[color:var(--lp-ink-3)]">Last updated {updated}</p>
          <div className="legal mt-8 flex flex-col gap-6">{children}</div>
        </main>
      </div>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="heading-6">{title}</h2>
      <div className="body-3 mt-2 flex flex-col gap-3 text-[color:var(--lp-ink-2)]">{children}</div>
    </section>
  );
}
