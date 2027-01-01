/**
 * Keeps the Render free instance awake during the hours students use the site.
 * Render stops a free service after 15 minutes without inbound traffic, so the
 * service requests its own public URL every 10 minutes.
 *
 * It rests between 01:00 and 07:00 Israel time because a workspace gets 750
 * free instance hours a month, and exceeding them suspends the service.
 * Set KEEP_ALIVE=false to turn it off, for example on a paid plan.
 */
const INTERVAL_MS = 10 * 60 * 1000;
const REST_START_HOUR = 1;
const REST_END_HOUR = 7;

const hourFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jerusalem",
  hour: "2-digit",
  hourCycle: "h23",
});

const isActiveHour = (date = new Date()) => {
  const hour = Number(hourFormat.format(date));
  return hour < REST_START_HOUR || hour >= REST_END_HOUR;
};

const startKeepAlive = () => {
  // Render sets RENDER_EXTERNAL_URL itself, so this is a no-op locally.
  const baseUrl = process.env.RENDER_EXTERNAL_URL;
  if (!baseUrl || process.env.KEEP_ALIVE === "false") return null;

  const timer = setInterval(async () => {
    if (!isActiveHour()) return;
    try {
      const response = await fetch(`${baseUrl}/api/health`, {
        signal: AbortSignal.timeout(30 * 1000),
      });
      await response.text();
    } catch (error) {
      console.warn("Keep-alive ping failed:", error.message);
    }
  }, INTERVAL_MS);
  timer.unref();
  return timer;
};

module.exports = { startKeepAlive, isActiveHour };
