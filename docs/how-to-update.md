# 更新のしかた（会社ホームページ）

## お知らせ・イベントを載せる
`src/content/news/` に Markdown ファイルを1つ追加すると、トップページと「お知らせ・イベント」一覧に自動で載ります。

```md
---
title: 1月20日（火）セミナーを開催します
date: 2027-01-05          # 掲載日（新しい順に並ぶ）
category: イベント        # お知らせ／イベント／開催報告
description: 一覧や検索結果に出る短い説明
eventDate: 2027年1月20日（火）10:00〜18:00   # イベントのときだけ
place: 東京・渋谷
fee: 3,000円（お一人さま）
applyUrl: https://example.com/apply          # 申込ページのURL（あればボタンが出る）
---

本文をここに書きます。
```

- 記事が1件もない種類（イベント・開催報告など）の絞り込みボタンは、一覧に出ません。
- 下書きにしたいときは `draft: true` を足します。

## 会社情報・文章を変える
| 変えたいもの | ファイル |
|---|---|
| 会社名・住所・電話・メール・メニュー・3つの事業の紹介文 | `src/data/site.ts` |
| ミッション・ビジョン・大切にしていること・代表あいさつ・講師紹介・受講生の声 | `src/data/company.ts` |
| 研修ページ（料金・流れなど） | `src/pages/training.astro` |
| 財務支援・営業支援ページ | `src/pages/finance.astro` / `src/pages/sales.astro` |

`【要確認】` と書いてある場所は、中川さんに確認が取れたら差し替える項目です（GitHub issue #15）。

## お問い合わせの送信先を変える
Cloudflare の設定（環境変数）で変えます。コードの変更はいりません。

| 設定名 | 中身 |
|---|---|
| `ADMIN_EMAIL` | 通知を受け取るメールアドレス。**カンマ区切りで複数人**に送れます（例：`a@example.com, b@example.com`）。未設定なら会社のメールアドレス（nakagawa@compassion-c.com）に送ります。メールが実際に届くのは `PUBLIC_SITE_MODE=production` のときだけです |
| `RESEND_API_KEY` / `MAIL_FROM` | メール送信サービス（Resend）の設定 |
| `PUBLIC_LINE_ADD_FRIEND_URL` | 公式LINEの友だち追加URL（既定は @072mwboc。astro.config.mjs に書いてある）。入れると、右上メニュー・フッター・お問い合わせ欄にLINEのボタンが出ます（未設定のあいだはメニューに「公式LINE（準備中）」と出ます） |
| `PUBLIC_SITE_MODE` | `review`（確認用：検索に出さない・フォームはテスト送信）／`production`（一般公開） |

## 写真
`public/photos/` にあります（中川さん提供のプロ撮影写真。実際の写真なので「AI生成」の表示は不要）。AIで作った画像を使うときは、画像の近くに小さく「※写真はイメージです」と添えてください（`src/components/PhotoNote.astro`。事業の写真は `src/data/site.ts` の `photoAi: true` で自動的に出ます）。

「大切にしていること」の背景（`tokyo-skyline.jpg`）だけは Unsplash の無料写真です（Unsplashライセンス：商用利用可・クレジット表記不要。出典 https://unsplash.com/photos/2WHTac8jVA8 ）。差し替えは `src/data/site.ts` の `valuesBgPhoto` を変えるだけで、トップと会社概要の両方が変わります。

## 表記ルール
「MG」という名前は使いません（研修は「経営シミュレーション研修」、サービス名は「未来経営ラボ」）。`npm run build` のときに自動でチェックされ、見つかるとビルドが止まります。

## 文章の改行
日本語の文章は、ビルドのときに自動で文節の区切りが入り、言葉の途中（「最/後」「お問/い合わせ」など）では折り返さないようになっています（`integrations/budoux.mjs`。Google の BudouX を使用）。文章を書くときに改行位置を気にする必要はありません。
