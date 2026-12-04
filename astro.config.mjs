// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import budoux from './integrations/budoux.mjs';

const secret = () => envField.string({ context: 'server', access: 'secret', optional: true });
const pub = () => envField.string({ context: 'client', access: 'public', optional: true });

export default defineConfig({
  // 本番の住所（www付きで来た人は Cloudflare で wwwなしへ転送する）
  site: 'https://compassion-c.com',
  adapter: cloudflare({ imageService: 'passthrough' }),
  // 送信完了ページは検索に出さない（noindex）ので、サイトマップにも載せない
  integrations: [sitemap({ filter: (page) => !page.includes('/thanks/') }), budoux()],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
  env: {
    schema: {
      // メール通知（Resend）。ADMIN_EMAIL はカンマ区切りで複数人に送れる
      RESEND_API_KEY: secret(),
      MAIL_FROM: secret(),
      ADMIN_EMAIL: secret(),
      // スパム対策（Cloudflare Turnstile）。サイトキーは公開してよい値なのでここに書く。
      // 秘密の鍵 TURNSTILE_SECRET_KEY は Worker の「変数とシークレット」に入れる（入るまでは確認なしで受け付ける）
      TURNSTILE_SECRET_KEY: secret(),
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({ context: 'client', access: 'public', optional: true, default: '0x4AAAAAAGfPBMh_Wu0DXtCX' }),
      // 公式LINE（友だち追加URL）。ID @072mwboc（2026-12-04 中川さんが開設）。公開してよい値なのでここに書く
      PUBLIC_LINE_ADD_FRIEND_URL: envField.string({ context: 'client', access: 'public', optional: true, default: 'https://line.me/R/ti/p/@072mwboc' }),
      // サイトの状態：production（一般公開・既定）／review（関係者確認用。検索除外・レビュー帯・フォームはテスト送信）
      PUBLIC_SITE_MODE: envField.enum({ context: 'client', access: 'public', values: ['review', 'production'], default: 'production' }),
    },
  },
});
