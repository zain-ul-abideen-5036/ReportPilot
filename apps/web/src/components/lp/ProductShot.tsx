import { CheckCircle, Circle, PaperPlaneTilt, Sparkle } from "@phosphor-icons/react/dist/ssr";
import { ReportDocument, type ReportInput } from "@reportpilot/report";
import type { Finding } from "@reportpilot/core";

export const SHOT_H = 640;
const PAGE_SCALE = 0.46;
const PAGE_W = 794 * PAGE_SCALE;
const PAGE_H = 1123 * PAGE_SCALE;
const PANEL_W = 320;

/** Frame padding 8 + border 2 + page area padding 32 + pages and gaps + panel. */
export const shotWidth = (pages: 1 | 2) => Math.ceil(8 * 2 + 2 + 32 + pages * PAGE_W + (pages - 1) * 24 + PANEL_W);

const DOT: Record<Finding["severity"], string> = {
  critical: "var(--lp-act)",
  warning: "var(--lp-watch)",
  positive: "var(--lp-good)",
  info: "var(--lp-ink-3)",
};

const STEPS = ["Draft", "In review", "Approved", "Sent"];

/**
 * The review screen as an account manager sees it: two real pages of the
 * client's PDF (the same components the PDF is printed from) beside the
 * review panel. Drawn at 1120 by 652 and scaled by FitToWidth.
 *
 * Radii nest: the 24 px outer frame has 8 px of padding, so the window
 * inside it is 16 px; panels inside the window's 16 px padding are 8 px.
 */
export function ProductShot({ input, findings, contact, pages = 2 }: { input: ReportInput; findings: Finding[]; contact: string; pages?: 1 | 2 }) {
  return (
    <div className="rounded-3xl bg-[color:var(--lp-raised)] p-2" style={{ width: shotWidth(pages), height: SHOT_H, boxShadow: "var(--lp-shadow-lifted)" }}>
      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[color:var(--lp-line)]">
        <div className="flex h-12 shrink-0 items-center justify-between px-4">
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-[color:var(--lp-line-strong)]" />
            <span className="size-3 rounded-full bg-[color:var(--lp-line-strong)]" />
            <span className="size-3 rounded-full bg-[color:var(--lp-line-strong)]" />
          </span>
          <span className="caption-1 text-[color:var(--lp-ink-2)]">{input.client.name} · October 2026</span>
          <span className="caption-3 rounded-full bg-[#f6ebd6] px-2 py-0.5 text-[color:var(--lp-watch)]">In review</span>
        </div>

        <div aria-hidden className="h-px shrink-0 bg-[color:var(--lp-line)]" />
        <div className="flex min-h-0 flex-1">
          <div className="flex flex-1 items-start justify-center gap-6 bg-[color:var(--lp-surface)] p-4">
            {(pages === 2 ? [0, 1] : [1]).map((page) => (
              <div key={page} className="overflow-hidden rounded-[2px] bg-white" style={{ width: PAGE_W, height: PAGE_H, boxShadow: "var(--lp-shadow)" }}>
                <div style={{ width: 794, transform: `scale(${PAGE_SCALE})`, transformOrigin: "top left" }}>
                  <ReportDocument {...input} only={page} />
                </div>
              </div>
            ))}
          </div>

          <div className="flex shrink-0 flex-col gap-4 p-4" style={{ width: PANEL_W }}>
            <ol className="grid grid-cols-4 gap-2">
              {STEPS.map((s, i) => (
                <li key={s} className="flex flex-col items-center gap-1 text-center">
                  {i < 2 ? <CheckCircle size={16} weight="fill" color="var(--lp-brand)" /> : <Circle size={16} color="var(--lp-line-strong)" />}
                  <span className={`caption-4 ${i < 2 ? "text-[color:var(--lp-ink)]" : "text-[color:var(--lp-ink-3)]"}`}>{s}</span>
                </li>
              ))}
            </ol>

            <div>
              <p className="title-4 mb-2">What the report says</p>
              <ul className="flex flex-col gap-2">
                {findings.slice(0, 4).map((f) => (
                  <li key={f.id} className="flex gap-2 rounded-[8px] border border-[color:var(--lp-line)] p-2">
                    <span className="mt-1 size-2 shrink-0 rounded-full" style={{ background: DOT[f.severity] }} />
                    <span className="caption-5 text-[color:var(--lp-ink-2)]">{f.title}</span>
                  </li>
                ))}
              </ul>
              <p className="caption-5 mt-2 flex items-center gap-1 text-[color:var(--lp-ink-3)]"><Sparkle size={12} />Every figure checked against the data</p>
            </div>

            <div>
              <p className="title-4 mb-2">Your note to the client</p>
              <p className="caption-5 rounded-[8px] border border-[color:var(--lp-line)] p-2 text-[color:var(--lp-ink-2)]">
                The implants page we rewrote in September is now your second biggest source of enquiries.
              </p>
            </div>

            <div className="mt-auto flex flex-col gap-2">
              <span className="btn btn-primary button-sm w-full"><CheckCircle size={16} weight="bold" />Approve report</span>
              <span className="caption-5 flex items-center justify-center gap-1 text-[color:var(--lp-ink-3)]"><PaperPlaneTilt size={12} />Sends to {contact}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
