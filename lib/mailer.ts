import nodemailer, { type Transporter } from 'nodemailer';

// Sends quote requests by SMTP when SMTP_HOST / SMTP_USER / SMTP_PASS are set.
// Without them the API answers 503 and the form falls back to the visitor's email app.

let cached: Transporter | null = null;

export const DEFAULT_MAIL_TO = 'sales@unitechsupply.com';

function transport(): Transporter | null {
  if (cached) return cached;
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASS: pass } = process.env;
  if (!host || !user || !pass) return null;
  const port = Number(process.env.SMTP_PORT || 587);
  cached = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
  return cached;
}

export type QuotePayload = {
  name: string;
  company: string;
  email: string;
  phone?: string;
  interest: string;
  product?: string;
  quantity?: string;
  message: string;
};

const esc = (s: string) => s.replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]!);

export async function sendQuoteEmail(q: QuotePayload): Promise<{ ok: boolean; reason?: 'not-configured' | 'send-failed' }> {
  const t = transport();
  if (!t) return { ok: false, reason: 'not-configured' };
  const rows: [string, string][] = [
    ['Name', q.name],
    ['Company', q.company],
    ['Email', q.email],
    ['Phone', q.phone || '(not given)'],
    ['Interest', q.interest],
    ['Product', q.product || '(not given)'],
    ['Quantity', q.quantity || '(not given)'],
  ];
  const text = ['New quote request from the Unitech Supply website', '', ...rows.map(([k, v]) => `${k.padEnd(9)} ${v}`), '', 'Message:', q.message].join('\n');
  const html = `
  <div style="font-family:Inter,Arial,sans-serif;color:#0f172a;max-width:620px;margin:0 auto">
    <div style="background:#101f63;color:#fff;padding:22px 24px;border-radius:14px 14px 0 0">
      <div style="font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#b2e4bd;font-weight:700">Unitech Supply · Website quote request</div>
      <div style="font-size:20px;font-weight:700;margin-top:6px">${esc(q.interest)}${q.product ? ` · ${esc(q.product)}` : ''}</div>
    </div>
    <div style="border:1px solid #e2e8f0;border-top:0;padding:22px 24px;border-radius:0 0 14px 14px">
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        ${rows.map(([k, v]) => `<tr><td style="padding:5px 0;color:#5b6b80;width:110px">${k}</td><td style="padding:5px 0;font-weight:600">${esc(v)}</td></tr>`).join('')}
      </table>
      <hr style="border:0;border-top:1px solid #e2e8f0;margin:16px 0">
      <div style="white-space:pre-wrap;font-size:14px;line-height:1.6">${esc(q.message)}</div>
    </div>
  </div>`;
  try {
    await t.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: process.env.MAIL_TO || DEFAULT_MAIL_TO,
      replyTo: `${q.name} <${q.email}>`,
      subject: `Quote request: ${q.interest}${q.product ? ` (${q.product})` : ''} from ${q.company}`,
      text,
      html,
    });
    return { ok: true };
  } catch (err) {
    console.error('[mailer] send failed', err);
    return { ok: false, reason: 'send-failed' };
  }
}
