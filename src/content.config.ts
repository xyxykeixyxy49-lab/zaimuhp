import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// お知らせ・イベント。src/content/news/ に Markdown を1つ足すと、トップと一覧に載る（書き方は docs/how-to-update.md）
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['お知らせ', 'イベント', '開催報告']).default('お知らせ'),
    description: z.string().optional(),
    // イベントのときだけ使う項目
    eventDate: z.string().optional(), // 例：'2026年12月16日（水）'
    eventStart: z.coerce.date().optional(), // 開催初日（トップで開催日の近い順に並べるのに使う）
    eventEnd: z.coerce.date().optional(), // 最終日（2日以上の研修だけ書く）。この日が過ぎると自動で「開催済み」になる
    place: z.string().optional(),
    placeMapUrl: z.string().url().optional(), // 会場の地図（Googleマップ）のURL
    time: z.string().optional(), // 例：'10:00〜18:30'
    fee: z.string().optional(),
    applyUrl: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news };
