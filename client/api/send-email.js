// Vercel function that sends mail on behalf of the API server.
//
// Render's free plan blocks SMTP ports, and Vercel does not. The server calls
// this with a one-time ticket only. The mail and the SMTP credentials are then
// fetched from the server's fixed address, so nobody else can send through
// here and no secrets need to be configured on Vercel.
const nodemailer = require("nodemailer");

const API_URL = process.env.MAIL_API_URL || "https://course4me.onrender.com";
const TICKET_PATTERN = /^[a-f0-9]{64}$/;

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, code: "METHOD" });
  }

  const ticket = req.body?.ticket;
  if (typeof ticket !== "string" || !TICKET_PATTERN.test(ticket)) {
    return res.status(400).json({ success: false, code: "TICKET" });
  }

  try {
    const response = await fetch(`${API_URL}/api/mail-jobs/claim`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticket }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      return res.status(403).json({ success: false, code: "TICKET" });
    }

    const { auth, mail } = await response.json();
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth,
      connectionTimeout: 8000,
      socketTimeout: 8000,
    });

    // A job without a mail only checks that Gmail accepts the credentials.
    if (mail) await transporter.sendMail(mail);
    else await transporter.verify();

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Sending mail failed:", error.code || error.name);
    return res
      .status(502)
      .json({ success: false, code: error.code || error.name });
  }
};
