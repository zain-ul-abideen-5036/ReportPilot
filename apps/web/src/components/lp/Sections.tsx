import Link from "next/link";
import {
  ArrowRight, CheckCircle, ClipboardText, Gauge, Heartbeat, MagnifyingGlass, PaintBrush, PaperPlaneTilt, PlugsConnected,
  ShieldCheck, SealCheck, TestTube, Warning, X,
} from "@phosphor-icons/react/dist/ssr";
import { UptimeStrip, VitalTrend } from "@reportpilot/charts";
import {
  THRESHOLDS, formatCls, formatInt, formatMs, formatPosition, formatSeconds, rateVital,
  type Finding, type ReportData, type VitalName,
} from "@reportpilot/core";
import { ReportDocument, type ReportInput } from "@reportpilot/report";

/** Section wrapper: flat background, 96 px of vertical space, one container width. */
export function Section({ id, tone = "plain", children, labelledBy }: { id?: string; tone?: "plain" | "surface"; children: React.ReactNode; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="scroll-mt-24 py-16 md:py-24" style={{ background: tone === "surface" ? "var(--lp-surface)" : "var(--lp-bg)" }}>
      <div className="mx-auto max-w-[1120px] px-4 md:px-6">{children}</div>
    </section>
  );
}

export function SectionHead({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="reveal mx-auto max-w-[680px] text-center">
      <p className="caption-3 uppercase tracking-wide text-[color:var(--lp-brand)]">{eyebrow}</p>
      <h2 id={id} className="heading-3 mt-3">{title}</h2>
      {children && <p className="body-3 mt-4 text-[color:var(--lp-ink-2)]">{children}</p>}
    </div>
  );
}

/* Problem and solution ---------------------------------------------------- */

const BY_HAND = [
  "Export Search Console data for every site",
  "Run PageSpeed on each key page, twice",
  "Check uptime, certificates and domain dates",
  "Paste charts into slides and fix the layout",
  "Write the commentary from a blank page",
  "Email it, then chase your own approval",
];

const WITH_RP = [
  "Collected overnight from every source",
  "Calculated the same way every month",
  "Each finding written up with its next step",
  "Rendered as your branded eight page PDF",
  "Waiting for you at 06:00 on report day",
  "Sent with the PDF and a private web link",
];

export function ProblemSolution() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      <div className="card reveal p-6 md:p-8">
        <p className="title-2 text-[color:var(--lp-ink-2)]">By hand</p>
        <p className="caption-2 mt-1 text-[color:var(--lp-ink-3)]">Two to four hours per client, every month</p>
        <ul className="mt-6 flex flex-col gap-3">
          {BY_HAND.map((t) => (
            <li key={t} className="body-6 flex gap-3 text-[color:var(--lp-ink-3)]">
              <X size={16} className="mt-0.5 shrink-0" aria-hidden />{t}
            </li>
          ))}
        </ul>
      </div>
      <div className="card card-shadow reveal p-6 md:p-8" style={{ transitionDelay: "120ms" }}>
        <p className="title-2">With ReportPilot</p>
        <p className="caption-2 mt-1 text-[color:var(--lp-brand)]">About ten minutes per client: the time it takes to read and approve</p>
        <ul className="mt-6 flex flex-col gap-3">
          {WITH_RP.map((t) => (
            <li key={t} className="body-5 flex gap-3">
              <CheckCircle size={16} weight="fill" className="mt-0.5 shrink-0" color="var(--lp-brand)" aria-hidden />{t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Benefits ---------------------------------------------------------------- */

function BenefitCard({ icon: Icon, title, body, children, className = "", delay = 0 }: {
  icon: typeof Gauge; title: string; body: string; children: React.ReactNode; className?: string; delay?: number;
}) {
  return (
    <article className={`card reveal flex flex-col p-6 ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      <span className="flex size-10 items-center justify-center rounded-xl bg-[color:var(--lp-brand-soft)] text-[color:var(--lp-brand)]">
        <Icon size={20} weight="duotone" aria-hidden />
      </span>
      <h3 className="heading-6 mt-4">{title}</h3>
      <p className="body-6 mt-2 text-[color:var(--lp-ink-2)]">{body}</p>
      <div className="mt-6 flex-1 overflow-hidden rounded-xl border border-[color:var(--lp-line)] bg-[color:var(--lp-surface)] p-4">{children}</div>
    </article>
  );
}

const VITALS: Array<{ key: VitalName; label: string; fmt: (v: number | null) => string }> = [
  { key: "lcp", label: "Loading", fmt: formatSeconds },
  { key: "inp", label: "Response", fmt: formatMs },
  { key: "cls", label: "Stability", fmt: formatCls },
];

const RATING = {
  good: { label: "Good", color: "var(--lp-good)" },
  "needs-improvement": { label: "Needs work", color: "var(--lp-watch)" },
  poor: { label: "Poor", color: "var(--lp-act)" },
  unknown: { label: "No data", color: "var(--lp-ink-3)" },
} as const;

export function Benefits({ report, brandInput }: { report: ReportData; brandInput: ReportInput }) {
  const s = report.search!;
  const sp = report.speed!;
  const up = report.uptime!;
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-6">
      <BenefitCard
        icon={MagnifyingGlass}
        className="md:col-span-3"
        title="Find next month's clicks, not just last month's"
        body="Keywords at positions 8 to 20 with real demand, and pages Google shows often but people rarely click, each with the clicks a fix is worth."
      >
        <table className="w-full">
          <caption className="sr-only">Keywords one push from page one, sample data</caption>
          <thead>
            <tr className="caption-4 text-left text-[color:var(--lp-ink-3)]">
              <th className="pb-2 font-medium">Search term</th>
              <th className="pb-2 text-right font-medium">Impressions</th>
              <th className="pb-2 text-right font-medium">Position</th>
            </tr>
          </thead>
          <tbody>
            {s.strikingDistance.slice(0, 4).map((q) => (
              <tr key={q.query} className="caption-2">
                <td className="py-2 pr-2">{q.query}</td>
                <td className="font-mono py-2 text-right">{formatInt(q.impressions)}</td>
                <td className="font-mono py-2 text-right text-[color:var(--lp-brand)]">{formatPosition(q.position)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </BenefitCard>

      <BenefitCard
        icon={Gauge}
        className="md:col-span-3"
        delay={100}
        title="Speed measured by real visitors"
        body="Core Web Vitals from Chrome users with a 25 week trend, plus lab scores taken as the median of three runs."
      >
        <ul className="grid grid-cols-3 gap-3">
          {VITALS.map((v) => {
            const value = sp.field[v.key];
            const rating = RATING[rateVital(v.key, value)];
            return (
              <li key={v.key} className="min-w-0">
                <p className="caption-4 text-[color:var(--lp-ink-3)]">{v.label}</p>
                <p className="font-mono title-2 mt-1">{v.fmt(value)}</p>
                <p className="caption-3 mt-1" style={{ color: rating.color }}>{rating.label}</p>
                <div className="mt-2">
                  <VitalTrend
                    title={`${v.label} over 25 weeks, sample data`}
                    values={sp.history.map((w) => w[v.key])}
                    good={THRESHOLDS[v.key].good}
                    poor={THRESHOLDS[v.key].poor}
                    width={140}
                    height={40}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </BenefitCard>

      <BenefitCard
        icon={Heartbeat}
        className="md:col-span-2"
        delay={0}
        title="Hear about downtime before the client does"
        body="Checks every five minutes. An alert only after two failures 30 seconds apart, so a blip never wakes anyone up."
      >
        <p className="font-mono heading-5">{up.summary.uptimePct.toFixed(2)}%</p>
        <p className="caption-5 text-[color:var(--lp-ink-3)]">uptime in October, one bar per day</p>
        <div className="mt-4">
          <UptimeStrip title="Daily uptime in October, sample data" days={up.days} width={300} height={28} />
        </div>
      </BenefitCard>

      <BenefitCard
        icon={ClipboardText}
        className="md:col-span-2"
        delay={100}
        title="Nothing goes out without your approval"
        body="Read the draft as the client will, add a note and approve. Or turn on automatic sending for clients who prefer it."
      >
        <ol className="flex flex-col gap-2">
          {[
            { s: "Draft", d: "Ready at 06:00", done: true },
            { s: "In review", d: "Your note added", done: true },
            { s: "Approved", d: "By you", done: true },
            { s: "Sent", d: "Email, PDF and link", done: false },
          ].map((step) => (
            <li key={step.s} className="flex items-center justify-between gap-3 rounded-[8px] bg-[color:var(--lp-raised)] px-3 py-2">
              <span className="caption-1 flex items-center gap-2">
                {step.done ? <CheckCircle size={16} weight="fill" color="var(--lp-brand)" aria-hidden /> : <PaperPlaneTilt size={16} color="var(--lp-ink-3)" aria-hidden />}
                {step.s}
              </span>
              <span className="caption-5 text-[color:var(--lp-ink-3)]">{step.d}</span>
            </li>
          ))}
        </ol>
      </BenefitCard>

      <BenefitCard
        icon={PaintBrush}
        className="md:col-span-2"
        delay={200}
        title="Your brand on every page"
        body="Your logo, colours, sender address and footer, with the client's logo on the cover. Clients never see ReportPilot."
      >
        <div className="flex items-start gap-4">
          <div className="shrink-0 overflow-hidden rounded-[2px] bg-white" style={{ width: 794 * 0.18, height: 1123 * 0.18, boxShadow: "var(--lp-shadow)" }} aria-hidden>
            <div style={{ width: 794, transform: "scale(0.18)", transformOrigin: "top left" }}>
              <ReportDocument {...brandInput} only={0} />
            </div>
          </div>
          <ul className="flex flex-col gap-2">
            {[["#1f4d3f", "#c8763b"], ["#0b5cc4", "#e8a33d"], ["#5b34c4", "#13a3b5"]].map(([a, b], i) => (
              <li key={a} className={`flex overflow-hidden rounded-full ${i === 1 ? "ring-2 ring-[color:var(--lp-brand)] ring-offset-2" : ""}`} aria-hidden>
                <span className="h-4 w-8" style={{ background: a }} />
                <span className="h-4 w-4" style={{ background: b }} />
              </li>
            ))}
            <li className="caption-5 text-[color:var(--lp-ink-3)]">Live preview while you edit</li>
          </ul>
        </div>
      </BenefitCard>
    </div>
  );
}

/* How it works ------------------------------------------------------------ */

const STEPS = [
  {
    icon: PlugsConnected,
    title: "Connect Search Console",
    body: "Add one service account as a read only user on the client's property. No Google sign in, and the client can remove it at any time. Sixteen months of history load on their own.",
  },
  {
    icon: ClipboardText,
    title: "Review the draft",
    body: "At 06:00 on each client's report day, in their own time zone, the draft is waiting: eight pages on search, speed and uptime, with every finding written up.",
  },
  {
    icon: PaperPlaneTilt,
    title: "Approve and send",
    body: "The client gets an email with a short summary, the PDF attached and a private link that works on a phone for 90 days.",
  },
];

export function HowItWorks() {
  return (
    <ol className="mt-12 grid gap-6 md:grid-cols-3">
      {STEPS.map((step, i) => (
        <li key={step.title} className="card reveal p-6" style={{ transitionDelay: `${i * 100}ms` }}>
          <div className="flex items-center justify-between">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[color:var(--lp-brand-soft)] text-[color:var(--lp-brand)]">
              <step.icon size={20} weight="duotone" aria-hidden />
            </span>
            <span className="font-mono caption-3 text-[color:var(--lp-ink-3)]">0{i + 1}</span>
          </div>
          <h3 className="heading-6 mt-6">{step.title}</h3>
          <p className="body-6 mt-2 text-[color:var(--lp-ink-2)]">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* Proof ------------------------------------------------------------------- */

const RULES = [
  { icon: SealCheck, title: "A number check on AI wording", body: "AI may rephrase the summary, never restate it. If its text contains a figure that is not in the data, the text is thrown away and the template is used." },
  { icon: ShieldCheck, title: "It never emails a client twice", body: "Each report is keyed on site and month, and a sent report cannot be sent again. A failed run picks up exactly where it stopped." },
  { icon: Warning, title: "Honest about missing data", body: "If PageSpeed is unavailable, the speed page says so. It never shows zeros or holds back the rest of the report." },
  { icon: TestTube, title: "Tested on every change", body: "162 automated tests and 79 browser tests, including accessibility checks, run before anything ships." },
];

export function Proof({ finding, sampleHref }: { finding: Finding | undefined; sampleHref: string }) {
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
      <ul className="grid gap-6 sm:grid-cols-2">
        {RULES.map((r, i) => (
          <li key={r.title} className="card reveal p-6" style={{ transitionDelay: `${(i % 2) * 100}ms` }}>
            <r.icon size={24} weight="duotone" color="var(--lp-brand)" aria-hidden />
            <h3 className="title-2 mt-4">{r.title}</h3>
            <p className="body-6 mt-2 text-[color:var(--lp-ink-2)]">{r.body}</p>
          </li>
        ))}
      </ul>
      {finding && (
        <aside aria-label="Example finding" className="card card-shadow reveal flex flex-col p-6" style={{ transitionDelay: "200ms" }}>
          <p className="caption-3 uppercase tracking-wide text-[color:var(--lp-ink-3)]">Real output from the demo</p>
          <p className="caption-3 mt-6 flex items-center gap-2 text-[color:var(--lp-act)]">
            <span className="size-2 rounded-full bg-[color:var(--lp-act)]" />Critical · Reliability
          </p>
          <h3 className="heading-5 mt-2">{finding.title}</h3>
          <p className="body-3 mt-3 text-[color:var(--lp-ink-2)]">{finding.sentence}</p>
          {finding.action && (
            <p className="body-6 mt-4 rounded-xl bg-[color:var(--lp-surface)] p-4">
              <span className="body-4">Next step: </span>{finding.action}
            </p>
          )}
          <Link href={sampleHref} className="link body-5 mt-auto inline-flex items-center gap-2 pt-6">
            Read a sample report<ArrowRight size={16} aria-hidden />
          </Link>
        </aside>
      )}
    </div>
  );
}

/* FAQ --------------------------------------------------------------------- */

export const FAQ: Array<{ q: string; a: string }> = [
  {
    q: "What does ReportPilot measure?",
    a: "Organic search from Google Search Console (clicks, impressions, click through rate, position, top queries and pages, devices and countries), speed from PageSpeed Insights and the Chrome UX Report, uptime checked every five minutes, SSL and domain expiry, and whether key pages are in Google's index.",
  },
  {
    q: "Do you need my clients' Google passwords?",
    a: "No. Each client adds one service account email as a Restricted, read only user on their Search Console property. There is no Google sign in and no consent screen, and the client can remove it at any time.",
  },
  {
    q: "Can I trust what the AI writes?",
    a: "Every finding comes from rules and templates first. AI may only rephrase the summary, and only aggregated figures are sent to it, never contact details. If its text contains any figure that is not in the data, it is discarded. You can switch AI off per client.",
  },
  {
    q: "When are reports ready?",
    a: "At 06:00 on each client's report day, any day from the 2nd to the 8th, in the client's own time zone. Search Console needs two days to settle, so the 2nd is the earliest. You approve, or turn on automatic sending for that client.",
  },
  {
    q: "What happens if a data source fails?",
    a: "Each source is collected on its own and retried. If one still fails, that section of the report says the data is unavailable this month. The rest of the report is unaffected and nothing shows as zero.",
  },
  {
    q: "What does my client receive?",
    a: "An email from your address with a short summary, the PDF attached, a plain text version, and a private link that works on a phone for 90 days. You can revoke the link at any time. Clients never need an account.",
  },
  {
    q: "Can reports carry my agency's brand?",
    a: "Yes. Your logo, colours, sender name, sender address and footer appear on every page and email, and the client's own logo goes on the cover.",
  },
  {
    q: "What does it cost to run?",
    a: "It is built to run on free tiers: Vercel or Cloudflare for the dashboard, Neon or Supabase for the database, GitHub Actions for monthly jobs, Cloudflare Workers for uptime, R2 for files and Resend for email. That covers roughly fifty sites. Free tier terms change, so check them, and note that Vercel's Hobby plan is for non commercial use.",
  },
  {
    q: "What does it not cover yet?",
    a: "Paid search, Bing and analytics. Google Analytics 4 is planned next. Search Console data is two to three days behind by design, and uptime is checked from one region.",
  },
];

export function Faq() {
  return (
    <div className="reveal mx-auto mt-12 flex max-w-[760px] flex-col gap-3">
      {FAQ.map((f) => (
        <details key={f.q} className="card group px-6 py-4">
          <summary className="title-2 flex items-center justify-between gap-4">
            {f.q}
            <span className="faq-plus relative flex size-8 shrink-0 items-center justify-center rounded-full bg-[color:var(--lp-surface)]" aria-hidden>
              <span className="absolute h-0.5 w-3 rounded-full bg-current" />
              <span className="absolute h-3 w-0.5 rounded-full bg-current" />
            </span>
          </summary>
          <p className="body-3 mt-3 pb-2 text-[color:var(--lp-ink-2)]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* Final call to action ---------------------------------------------------- */

export function FinalCta() {
  return (
    <div className="card card-shadow reveal mx-auto flex max-w-[880px] flex-col items-center p-8 text-center md:p-16">
      <h2 id="cta-heading" className="heading-3 max-w-[680px]">See next month&apos;s reports before you write them</h2>
      <p className="body-3 mt-4 max-w-[560px] text-[color:var(--lp-ink-2)]">
        Free to run on free tiers. No signup and no card: the demo opens a sample agency with eight clients, ready to review.
      </p>
      <Link href="/demo" prefetch={false} className="btn btn-primary button-md mt-8">
        Open the live demo<ArrowRight size={16} className="btn-arrow" aria-hidden />
      </Link>
      <p className="caption-5 mt-4 text-[color:var(--lp-ink-3)]">Demo data is fictional. Nothing is ever sent from the demo.</p>
    </div>
  );
}
