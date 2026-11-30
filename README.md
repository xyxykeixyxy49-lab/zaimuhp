# compassion consulting株式会社 ホームページ

compassion consulting株式会社（コンパッションコンサルティング／代表：中川達也さん）の会社ホームページ。
合言葉は「利よりも、義を。」。研修（未来経営ラボ）・財務支援・営業支援の3つの事業を紹介する。

> 2026-11-28 の打ち合わせで、団体HP（未来会計の夜明け（仮））として作っていたものを、会社のホームページに作り替えることになった（issue #6）。
> 研修では「MG」という名前を使わない方針（「経営シミュレーション研修」「未来経営ラボ」と書く）。

| 場所 | 役割 |
|---|---|
| GitHub（このリポジトリ） | ホームページの本体・変更履歴・作業項目（issue） |
| Notion「コンパッションコンサルティング株式会社」→「ホームページ作成」 | 打ち合わせ記録・決定事項 |
| Google Drive「プロの写真」（中川さん提供） | 写真素材 |

公開先：Cloudflare Workers。本番の住所は https://compassion-c.com（www付きは転送）、確認用は zaimuhp.xyxykeixyxy49.workers.dev。更新のしかたは [docs/how-to-update.md](docs/how-to-update.md)。

## ページ構成

| ページ | アドレス |
|---|---|
| トップ | `/` |
| 研修事業（未来経営ラボ） | `/training/` |
| 財務支援事業 | `/finance/` |
| 営業支援事業 | `/sales/` |
| 会社概要 | `/company/` |
| お知らせ・イベント | `/news/` |
| お問い合わせ | `/contact/` |
| プライバシーポリシー | `/privacy/` |

## 開発

```bash
npm install
npm run dev        # http://localhost:4321 でプレビュー
npm run build      # 表記チェック → 本番ビルド
```

## 表記チェック

```bash
npm run check:terms                  # src/ と dist/ を検査
node tools/check-terms.mjs 原稿.md  # 任意のファイルを検査
```

## 次にやること

issue #6（全体）と #15（中川さんに確認すること）を参照。
