import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/lp/LegalPage";
import "../landing.css";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What ReportPilot stores, why, for how long, and who can see it.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" updated="4 December 2026">
      <LegalSection title="What is stored">
        <p>ReportPilot stores website performance data on behalf of agencies: Search Console totals and top queries and pages, PageSpeed and Chrome UX Report figures, uptime checks and incidents, and SSL and domain expiry dates. Search Console data is aggregated and anonymised by Google, so nothing identifies an individual searcher.</p>
        <p>The only personal data is the name and email address of each client contact, used to send reports, and the name and email address of each agency user, used for signing in and the audit log.</p>
      </LegalSection>
      <LegalSection title="How long it is kept">
        <p>Raw uptime checks are deleted after 90 days. Daily rollups, reports and the audit log are kept while the client is active. Sign in links expire after 15 minutes and work once. Removing a contact deletes their details, and removing a client deletes all of that client&apos;s data.</p>
      </LegalSection>
      <LegalSection title="Who can see it">
        <p>Agency users see only their own organisation&apos;s clients. Clients never have accounts: they receive a PDF and a private link that expires after 90 days, can be revoked, and is hidden from search engines. Google access is read only and can be removed by the client at any time.</p>
      </LegalSection>
      <LegalSection title="Where it is processed">
        <p>The database runs on Postgres (Neon or Supabase), files on Cloudflare R2, and email on Resend. Optional AI wording uses Google Gemini and receives aggregated figures only, never contact details. AI can be switched off for any client.</p>
      </LegalSection>
      <LegalSection title="Cookies">
        <p>ReportPilot sets only the cookies it needs to work: a session cookie once you sign in, and in the public demo a cookie that remembers your own demo changes. There are no advertising or analytics cookies.</p>
      </LegalSection>
      <LegalSection title="The public demo">
        <p>The demo uses a fictional agency and fictional clients. Nothing you do in it is sent to anyone, and your changes stay in your own browser.</p>
      </LegalSection>
    </LegalPage>
  );
}
