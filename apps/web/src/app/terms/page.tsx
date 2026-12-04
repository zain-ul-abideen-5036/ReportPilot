import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/lp/LegalPage";
import "../landing.css";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms for using ReportPilot and its public demo.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated="4 December 2026">
      <LegalSection title="The software">
        <p>ReportPilot is software an agency runs on its own accounts with its hosting, database and email providers. It is provided as is, without warranty of any kind. Each agency is responsible for its own deployment, its providers&apos; terms and its own obligations to its clients.</p>
      </LegalSection>
      <LegalSection title="Your data and your clients">
        <p>Report data belongs to the agency and its clients. Agencies are responsible for having permission to access each client&apos;s Search Console property and for telling clients how their contact details are used. The privacy page describes what is stored.</p>
      </LegalSection>
      <LegalSection title="Reports and figures">
        <p>Figures come from Google Search Console, PageSpeed Insights, the Chrome UX Report and ReportPilot&apos;s own checks. Search Console data is two to three days behind and anonymises rare queries, so totals may differ slightly from other tools. Every report is meant to be reviewed by the agency before it is sent.</p>
      </LegalSection>
      <LegalSection title="The public demo">
        <p>The demo is for evaluation only. Its agency, clients and figures are fictional, nothing is sent from it, and it may change or reset at any time.</p>
      </LegalSection>
      <LegalSection title="Free tiers">
        <p>ReportPilot is designed to run on providers&apos; free tiers. Those tiers have limits and terms that change; Vercel&apos;s Hobby plan, for example, is for personal and non commercial use. Check each provider&apos;s current terms before using it for client work.</p>
      </LegalSection>
    </LegalPage>
  );
}
