import { createLead } from "@/lib/db";

const DATABASE_TIMEOUT_MS = 5_000;
const SCRIPT_TIMEOUT_MS = 10_000;
const RETRY_DELAYS_MS = [500, 1_500];

type LeadInput = Parameters<typeof createLead>[0] & { source: string; details?: unknown };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Keeps a copy of the inquiry in our own database, so it survives a Google Sheets outage. */
export async function saveLeadToDatabase({ source, details, message, ...lead }: LeadInput): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      createLead({ ...lead, message: JSON.stringify({ source, message: message ?? "", details: details ?? null }) }),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("Database timed out")), DATABASE_TIMEOUT_MS);
      }),
    ]);
    return true;
  } catch (error) {
    // Error names only: messages can contain the customer's details.
    console.error(`Lead database save failed (${source}):`, error instanceof Error ? error.name : "unknown error");
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Sends the inquiry to Google Apps Script and retries temporary failures.
 * A timeout is not retried, because the row may already have been written.
 */
export async function sendLeadToScript(url: string, payload: unknown): Promise<boolean> {
  if (!url) return false;

  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt += 1) {
    if (attempt > 0) await wait(RETRY_DELAYS_MS[attempt - 1]);
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(SCRIPT_TIMEOUT_MS),
      });
      const text = await response.text();
      if (response.ok) {
        try {
          return (JSON.parse(text) as { success?: boolean } | null)?.success !== false;
        } catch {
          return true; // Some Apps Script deployments return an empty or non-JSON success body.
        }
      }
      console.error("Lead script returned status", response.status);
      if (response.status < 500 && response.status !== 429) return false;
    } catch (error) {
      const name = error instanceof Error ? error.name : "unknown error";
      console.error("Lead script request failed:", name);
      if (name === "TimeoutError" || name === "AbortError") return false;
    }
  }
  return false;
}

/** An inquiry counts as received once at least one copy is stored. */
export async function deliverLead(url: string, payload: unknown, lead: LeadInput): Promise<boolean> {
  const [stored, sent] = await Promise.all([saveLeadToDatabase(lead), sendLeadToScript(url, payload)]);
  if (stored && !sent) console.error(`Lead from ${lead.source} is only in the database; the Google Sheet copy failed.`);
  return stored || sent;
}
