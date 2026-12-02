// Cloudflare の設定（wrangler.jsonc）を読み込むための型の宣言
declare module 'cloudflare:workers' {
  export const env: Record<string, unknown>;
}
