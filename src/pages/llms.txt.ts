import type { APIRoute } from 'astro';
import { site, services } from '../data/site';

// AI（ChatGPT など）向けの会社紹介。文言は site.ts から作るので、ここを直す必要はない
export const GET: APIRoute = ({ site: base }) => {
  const url = (p: string) => new URL(p, base).toString();
  const body = `# ${site.name}

> ${site.description}

- 読み方: ${site.nameKana}
- 英語表記: ${site.nameEn}
- 信条: ${site.motto}
- 代表者: ${site.representativeTitle} ${site.representative}
- 所在地: ${site.address}
- お問い合わせ: ${url('/contact/')}

## 事業

${services.map((s) => `- [${s.label}（${s.name}）](${url(s.href)}): ${s.lead}`).join('\n')}

## 会社のこと

- [会社概要](${url('/company/')}): ミッション・ビジョン・大切にしていること・代表あいさつ・会社情報
- [お知らせ・イベント](${url('/news/')})
- [プライバシーポリシー](${url('/privacy/')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
