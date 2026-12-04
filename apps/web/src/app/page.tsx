import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CurrencyGbp, Heartbeat, TestTube } from "@phosphor-icons/react/dist/ssr";
import { sampleSite } from "@/lib/data";
import { Nav } from "@/components/lp/Nav";
import { Brand } from "@/components/lp/Brand";
import { FitToWidth } from "@/components/lp/FitToWidth";
import { ProductShot, SHOT_H, shotWidth } from "@/components/lp/ProductShot";
import { RevealObserver } from "@/components/lp/Reveal";
import { TaglineReveal } from "@/components/lp/TaglineReveal";
import { Benefits, FAQ, Faq, FinalCta, HowItWorks, ProblemSolution, Proof, Section, SectionHead } from "@/components/lp/Sections";
import "./landing.css";

const TITLE = "ReportPilot: monthly client reports for web agencies";
const DESCRIPTION =
  "ReportPilot collects Search Console, PageSpeed and uptime for every client site, writes the findings in plain English and drafts a branded PDF for you to approve. Free to run on free tiers.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", siteName: "ReportPilot" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const PROOF = [
  { icon: CurrencyGbp, text: "£0 a month on free tiers" },
  { icon: Heartbeat, text: "Uptime checked every five minutes" },
  { icon: TestTube, text: "162 automated tests on every change" },
];

/**
 * The landing page: one offer (monthly client reports, drafted for you),
 * one audience (web agencies on retainers), one action (open the demo).
 * Built to the landing page design rules in landing.css.
 */
export default function Landing() {
  const { row, org, now } = sampleSite("site_harlow");
  const vets = sampleSite("site_calder").row;
  const input = {
    report: row.report,
    narrative: row.narrative,
    org: { name: org.name, primary: org.primary, accent: org.accent, footer: org.footer, initials: "NF" },
    client: { name: row.client.name },
    preparedBy: row.manager.name,
    managerNotes: row.notes || null,
    generatedAt: now.toISOString(),
  };
  const brandInput = { ...input, org: { ...input.org, name: "Halden & Moss", initials: "HM", primary: "#0b5cc4", accent: "#e8a33d" } };
  const finding = vets.report.findings.find((f) => f.area === "reliability" && f.severity === "critical") ?? vets.report.findings[0];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="lp min-h-dvh overflow-x-clip">
      <noscript><style>{".lp .reveal{opacity:1;transform:none}"}</style></noscript>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <a href="#main" className="btn btn-secondary button-sm sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50">Skip to content</a>
      <RevealObserver />
      <Nav />

      <main id="main">
        {/* Hero */}
        <section aria-labelledby="hero-heading" className="px-4 pt-32 md:px-6 md:pt-40">
          <div className="mx-auto flex max-w-[880px] flex-col items-center text-center">
            <p className="rise caption-1 inline-flex items-center gap-2 rounded-full bg-[color:var(--lp-surface)] px-3 py-1 text-[color:var(--lp-ink-2)]">
              <span className="size-2 rounded-full bg-[color:var(--lp-good)]" aria-hidden />For web agencies on monthly retainers
            </p>
            <h1 id="hero-heading" className="rise heading-1 hero-gradient mt-6 max-w-[680px] pb-2" style={{ animationDelay: "60ms" }}>
              <span className="block">Monthly client reports</span>
              <span className="block">for web agencies,</span>
              <span className="block">drafted before</span>
              <span className="block">you start work</span>
            </h1>
            <p className="rise body-7 mt-6 max-w-[680px] text-[color:var(--lp-ink-2)]" style={{ animationDelay: "120ms" }}>
              ReportPilot collects Search Console, PageSpeed and uptime for every client site, writes what changed in plain English and drafts a branded PDF.
              You read it, add a note and approve.
            </p>
            <div className="rise mt-8 flex flex-col items-center gap-3" style={{ animationDelay: "180ms" }}>
              <Link href="/demo" prefetch={false} className="btn btn-primary button-md">
                Open the live demo<ArrowRight size={16} className="btn-arrow" aria-hidden />
              </Link>
              <p className="caption-5 text-[color:var(--lp-ink-3)]">No signup. Opens a sample agency with eight clients.</p>
            </div>
            <ul className="rise mt-8 flex max-w-[880px] flex-wrap justify-center gap-x-6 gap-y-2" style={{ animationDelay: "240ms" }} aria-label="At a glance">
              {PROOF.map((p) => (
                <li key={p.text} className="caption-1 flex items-center gap-2 text-[color:var(--lp-ink-2)]">
                  <p.icon size={16} weight="duotone" color="var(--lp-brand)" aria-hidden />{p.text}
                </li>
              ))}
            </ul>
          </div>

          <figure className="hero-visual mx-auto mt-16 max-w-[1120px]">
            <figcaption className="sr-only">
              The review screen: two pages of a client&apos;s October report beside the review panel, with the findings, the account manager&apos;s note and the Approve button.
            </figcaption>
            <div aria-hidden>
            {/* Phones get a narrower composition (one page and the panel) so the shot stays legible. */}
            <FitToWidth width={shotWidth(1)} height={SHOT_H} className="sm:hidden">
              <div className="settle">
                <ProductShot pages={1} input={input} findings={row.report.findings} contact={row.client.contact.name} />
              </div>
            </FitToWidth>
            <FitToWidth width={shotWidth(2)} height={SHOT_H} className="hidden sm:block">
              <div className="settle">
                <ProductShot pages={2} input={input} findings={row.report.findings} contact={row.client.contact.name} />
              </div>
            </FitToWidth>
            </div>
          </figure>
        </section>

        <Section id="problem" labelledBy="problem-heading">
          <SectionHead id="problem-heading" eyebrow="The problem" title="Two to four hours per client, every month">
            Exports, screenshots, commentary and an email. With twenty clients, monthly reporting is a full working week before anyone does any actual work.
          </SectionHead>
          <ProblemSolution />
        </Section>

        <Section id="benefits" tone="surface" labelledBy="benefits-heading">
          <SectionHead id="benefits-heading" eyebrow="What you get" title="Everything a client asks about, on one report">
            Eight branded pages every month: search, opportunities, speed, uptime and next steps. The visuals below use the demo agency&apos;s sample data.
          </SectionHead>
          <Benefits report={row.report} brandInput={brandInput} />
        </Section>

        <section aria-label="In short" className="px-4 py-24 md:px-6 md:py-24">
          <TaglineReveal lines={["Every figure checked.", "Every finding in plain English.", "Every report approved by you."]} />
        </section>

        <Section id="how" tone="surface" labelledBy="how-heading">
          <SectionHead id="how-heading" eyebrow="How it works" title="Set up once. Approve once a month.">
            About five minutes per client to set up. After that, the only regular step is yours: reading and approving.
          </SectionHead>
          <HowItWorks />
        </Section>

        <Section id="proof" labelledBy="proof-heading">
          <SectionHead id="proof-heading" eyebrow="Why trust it" title="Built so you can stand behind every report">
            These are the rules the product follows when nobody is watching, and each one is covered by automated tests.
          </SectionHead>
          <Proof finding={finding} sampleHref={`/r/${row.shareToken}`} />
        </Section>

        <Section id="faq" tone="surface" labelledBy="faq-heading">
          <SectionHead id="faq-heading" eyebrow="FAQ" title="Questions agencies ask first" />
          <Faq />
        </Section>

        <section aria-labelledby="cta-heading" className="px-4 py-16 md:px-6 md:py-24">
          <FinalCta />
        </section>
      </main>

      <footer className="px-4 pb-12 md:px-6">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-6 rounded-3xl bg-[color:var(--lp-surface)] p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <Brand />
            <p className="caption-5 mt-2 text-[color:var(--lp-ink-3)]">Monthly client reports for web agencies. Demo data is fictional.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-6">
              <li><Link href="/privacy" className="nav-link caption-1">Privacy</Link></li>
              <li><Link href="/terms" className="nav-link caption-1">Terms</Link></li>
              <li><Link href="/sign-in" className="nav-link caption-1">Sign in</Link></li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}
