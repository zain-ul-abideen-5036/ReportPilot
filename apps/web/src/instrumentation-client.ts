/**
 * Browser error tracking, active only when NEXT_PUBLIC_SENTRY_DSN is set
 * at build time. Errors only: no performance tracing, no session replay.
 * Imported lazily, so a deployment without a DSN ships none of Sentry's
 * code to the browser.
 */
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn) {
  void import("@sentry/nextjs").then((Sentry) => Sentry.init({ dsn, tracesSampleRate: 0 }));
}
