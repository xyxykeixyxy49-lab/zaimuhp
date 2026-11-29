// メール送信（Resend）。キー未設定なら何もしない。
// to はカンマ区切りで複数人に送れる（例：ADMIN_EMAIL="a@example.com, b@example.com"）
import { getSecret } from 'astro:env/server';

export const splitAddresses = (v: string) => v.split(/[,\s、]+/).map((s) => s.trim()).filter(Boolean);

export async function sendMail(to: string, subject: string, text: string, replyTo?: string) {
  const key = getSecret('RESEND_API_KEY');
  const from = getSecret('MAIL_FROM');
  const list = splitAddresses(to);
  if (!key || !from || !list.length) return false;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: list, subject, text, reply_to: replyTo }),
  });
  if (!res.ok) console.error('mail failed', res.status, await res.text());
  return res.ok;
}
