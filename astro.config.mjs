// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const secret = () => envField.string({ context: 'server', access: 'secret', optional: true });
const pub = () => envField.string({ context: 'client', access: 'public', optional: true });

export default defineConfig({
  // 本番ドメイン（compassion-c.com など）が決まったら差し替える
  site: 'https://zaimuhp.xyxykeixyxy49.workers.dev',
  adapter: cloudflare({ imageService: 'passthrough' }),
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
  env: {
    schema: {
      // メール通知（Resend）。ADMIN_EMAIL はカンマ区切りで複数人に送れる
      RESEND_API_KEY: secret(),
      MAIL_FROM: secret(),
      ADMIN_EMAIL: secret(),
      // スパム対策（Cloudflare Turnstile）
      TURNSTILE_SECRET_KEY: secret(),
      PUBLIC_TURNSTILE_SITE_KEY: pub(),
      // 公式LINE（友だち追加URL）
      PUBLIC_LINE_ADD_FRIEND_URL: pub(),
      // サイトの状態：review（関係者確認用。検索除外・レビュー帯・フォームはテスト送信）／production（一般公開）
      PUBLIC_SITE_MODE: envField.enum({ context: 'client', access: 'public', values: ['review', 'production'], default: 'review' }),
    },
  },
});
