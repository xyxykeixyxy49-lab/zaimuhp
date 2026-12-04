// お問い合わせフォームの受け口。
// 管理者（ADMIN_EMAIL。カンマ区切りで複数可）へ通知 → 送信者へ自動返信 → 完了ページへ。
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { PUBLIC_SITE_MODE } from 'astro:env/client';
import { contactTopics, site } from '../../data/site';
import { sendMail } from '../../lib/mail';
import { adminNoticeMail, autoReplyMail, fillMail } from '../../data/mail';
import { env } from 'cloudflare:workers';

export const prerender = false;

const s = (v: FormDataEntryValue | null, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const bad = (msg: string) =>
  new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>入力内容をご確認ください</title><body style="font-family:sans-serif;max-width:640px;margin:48px auto;padding:0 16px;line-height:1.8"><h1 style="font-size:1.25rem">入力内容をご確認ください</h1><p>${msg}</p><p><a href="javascript:history.back()">← 入力画面に戻る</a></p></body>`,
    { status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );

async function verifyTurnstile(token: string, ip: string | null) {
  const secret = getSecret('TURNSTILE_SECRET_KEY');
  if (!secret) return true; // 未設定なら検証しない
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }),
  });
  return ((await res.json()) as { success?: boolean }).success === true;
}

// 送信回数の制限（Cloudflare の無料機能。設定が無い環境では制限しない）
type Limiter = { limit: (o: { key: string }) => Promise<{ success: boolean }> };
async function allowed(name: 'CONTACT_BY_IP' | 'CONTACT_BY_EMAIL', key: string) {
  const limiter = env[name] as Limiter | undefined;
  if (!limiter || !key) return true;
  try {
    return (await limiter.limit({ key })).success;
  } catch {
    return true;
  }
}
const tooMany = () =>
  bad('短い時間に何度も送信されたため、受け付けを一時的に止めています。1分ほど待ってから、もう一度お試しください。');

export const POST: APIRoute = async ({ request, redirect }) => {
  const ip = request.headers.get('CF-Connecting-IP') ?? '';
  if (!(await allowed('CONTACT_BY_IP', ip))) return tooMany();
  const form = await request.formData();

  // 迷惑メール対策：見えない入力欄＋Turnstile
  if (s(form.get('website'))) return redirect('/thanks/', 303);
  if (!(await verifyTurnstile(s(form.get('cf-turnstile-response'), 4096), request.headers.get('CF-Connecting-IP')))) {
    return bad('迷惑メール対策の確認に失敗しました。お手数ですが再度お試しください。');
  }

  const topic = s(form.get('topic'), 50);
  const name = s(form.get('name'), 80);
  const email = s(form.get('email'), 254).toLowerCase();
  const tel = s(form.get('tel'), 30);
  const company = s(form.get('company'), 100);
  const message = s(form.get('message'), 3000);
  if (!(contactTopics as readonly string[]).includes(topic)) return bad('お問い合わせの種類を選んでください。');
  if (!name) return bad('お名前を入力してください。');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad('メールアドレスの形式が正しくありません。');
  if (!message) return bad('お問い合わせ内容を入力してください。');
  if (s(form.get('privacy')) !== 'on') return bad('個人情報の取り扱いへの同意が必要です。');
  if (!(await allowed('CONTACT_BY_EMAIL', email))) return tooMany();

  const body = [
    ['種類', topic],
    ['お名前', name],
    ['会社名', company],
    ['メール', email],
    ['電話', tel],
    ['内容', message],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}：${v}`)
    .join('\n');

  // 確認用の公開版：メールは送らず、完了画面だけ表示する
  if (PUBLIC_SITE_MODE !== 'production') return redirect('/thanks/?test=1', 303);

  const values = {
    お名前: name,
    種類: topic,
    入力内容: body,
    流入元: s(form.get('source'), 500) || '不明',
    当社名: site.name,
    当社電話: site.tel,
    当社メール: site.email,
  };
  const admin = getSecret('ADMIN_EMAIL') || site.email;
  await sendMail(admin, fillMail(adminNoticeMail.subject, values), fillMail(adminNoticeMail.body, values), email);
  // 受付確認メール：入力内容を載せて、送った人があとで見返せるようにする。
  // 他人のアドレスで悪用されないよう、ロボット対策（Turnstile）と送信回数の制限で守っている。
  await sendMail(email, fillMail(autoReplyMail.subject, values), fillMail(autoReplyMail.body, values));

  return redirect('/thanks/', 303);
};
