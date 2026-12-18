import type { CollectionEntry } from 'astro:content';

type News = CollectionEntry<'news'>;

// 日本時間の「今日」を 'YYYY-MM-DD' で返す
const todayJst = (now = new Date()) => new Date(now.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);

// イベントの最終日（eventEnd がなければ開催初日）。'YYYY-MM-DD'
export const lastDay = (n: News) => (n.data.eventEnd ?? n.data.eventStart)?.toISOString().slice(0, 10);

// 開催日が過ぎたイベントか（最終日の翌日0時〈日本時間〉から「開催済み」になる）
export const isEnded = (n: News, now = new Date()) => {
  if (n.data.category !== 'イベント') return false;
  const last = lastDay(n);
  return !!last && last < todayJst(now);
};

// これから開催するイベントか
export const isUpcoming = (n: News, now = new Date()) => n.data.category === 'イベント' && !isEnded(n, now);

// 一覧のラベル。開催日が過ぎたイベントは「開催済み」と表示する
export const label = (n: News, now = new Date()) => (isEnded(n, now) ? '開催済み' : n.data.category);

// 開催日が過ぎたかどうかは、ページを開いたときにも確かめる（Base.astro の小さなスクリプト）。
// サイトを作り直さなくても、日付が変われば自動で「開催済み」に切り替わる。
// 使い方：イベントの部品に data-event-end="最終日" を付ける。
//   ・class="hide-if-ended" … 開催日が過ぎたら隠す（トップの開催予定カード、研修ページの一覧）
//   ・中の class="when-upcoming" … 開催前だけ見せる／class="when-ended" … 開催後だけ見せる
export const eventAttrs = (n: News, now = new Date()) =>
  n.data.category === 'イベント' && lastDay(n) ? { 'data-event-end': lastDay(n), 'data-ended': isEnded(n, now) ? '' : undefined } : {};
