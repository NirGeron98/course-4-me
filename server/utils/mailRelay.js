/**
 * Sends mail through the Vercel function in client/api/send-email.js, because
 * Render's free plan blocks outbound SMTP. The function receives only a random
 * ticket and exchanges it here, once and within a minute, for the job.
 */
const crypto = require("crypto");

const TICKET_TTL_MS = 60 * 1000;
const RELAY_TIMEOUT_MS = 25 * 1000;
const jobs = new Map();

// RENDER is set by Render itself. EMAIL_RELAY=false returns to direct SMTP,
// for example on a paid plan.
const shouldUseRelay = () =>
  Boolean(process.env.RENDER) && process.env.EMAIL_RELAY !== "false";

const claimJob = (ticket) => {
  const entry = jobs.get(ticket);
  jobs.delete(ticket);
  return entry && entry.expires > Date.now() ? entry.job : null;
};

const runThroughRelay = async (job) => {
  const frontendUrl = (process.env.FRONTEND_URL || process.env.CLIENT_URL || "")
    .split(",")[0]
    .trim()
    .replace(/\/$/, "");
  const ticket = crypto.randomBytes(32).toString("hex");
  jobs.set(ticket, { job, expires: Date.now() + TICKET_TTL_MS });

  try {
    const response = await fetch(`${frontendUrl}/api/send-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticket }),
      signal: AbortSignal.timeout(RELAY_TIMEOUT_MS),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.success) {
      const error = new Error("Mail relay failed");
      error.code = result.code || `HTTP_${response.status}`;
      throw error;
    }
  } finally {
    jobs.delete(ticket);
  }
};

module.exports = { shouldUseRelay, runThroughRelay, claimJob };
