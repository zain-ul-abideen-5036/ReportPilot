import { LogoMark } from "@/components/shell/Logo";

/** The ReportPilot mark with a wordmark set in the landing page's own type style. */
export function Brand() {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark size={24} />
      <span className="title-3 text-[color:var(--lp-ink)]">
        Report<span className="text-[color:var(--lp-ink-3)]">Pilot</span>
      </span>
    </span>
  );
}
