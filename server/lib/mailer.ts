/** Transactional email through Resend's REST API. No-op (logs) when RESEND_API_KEY is unset. */

const RESEND_ENDPOINT = "https://api.resend.com/emails"
const SEND_TIMEOUT_MS = 8_000

export type MailMessage = {
  to: string
  subject: string
  text: string
  html: string
}

export function mailerConfigured() {
  return Boolean(process.env.RESEND_API_KEY?.trim())
}

function fromAddress() {
  return process.env.EMAIL_FROM?.trim() || "Aureole <no-reply@aureole.cloud>"
}

export async function sendMail(message: MailMessage): Promise<boolean> {
  const key = process.env.RESEND_API_KEY?.trim()
  if (!key) {
    console.info(`[aureole:mail] not configured, skipped "${message.subject}"`)
    return false
  }
  try {
    const res = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from: fromAddress(), ...message }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    })
    if (!res.ok) {
      const detail = (await res.text()).slice(0, 300)
      console.error(`[aureole:mail] send failed ${res.status}: ${detail}`)
      return false
    }
    return true
  } catch (error) {
    console.error("[aureole:mail] send error", error)
    return false
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

/** One calm layout for every message: serif heading, one paragraph, one ink button. */
export function renderMail(opts: {
  heading: string
  body: string
  action: string
  url: string
  footnote: string
}) {
  const h = escapeHtml(opts.heading)
  const b = escapeHtml(opts.body)
  const a = escapeHtml(opts.action)
  const u = escapeHtml(opts.url)
  const f = escapeHtml(opts.footnote)
  const html = `<!doctype html><html><body style="margin:0;background:#eef3f8;padding:40px 16px;font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;color:#1c2333">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:18px;padding:36px 32px;border:1px solid #dde5ee">
<tr><td style="font-size:13px;letter-spacing:.02em;color:#8a6d2f;padding-bottom:20px">&#9711; Aureole</td></tr>
<tr><td style="font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.25;padding-bottom:14px">${h}</td></tr>
<tr><td style="font-size:15px;line-height:1.6;color:#3c465a;padding-bottom:28px">${b}</td></tr>
<tr><td><a href="${u}" style="display:inline-block;background:#1c2333;color:#ffffff;text-decoration:none;font-size:14px;padding:12px 22px;border-radius:999px">${a}</a></td></tr>
<tr><td style="font-size:12px;line-height:1.6;color:#7a8497;padding-top:28px">${f}<br><span style="word-break:break-all">${u}</span></td></tr>
</table></td></tr></table></body></html>`
  const text = `${opts.heading}\n\n${opts.body}\n\n${opts.action}: ${opts.url}\n\n${opts.footnote}`
  return { html, text }
}
