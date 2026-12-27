// 日本語の文章が「最/後には」「お問/い合わせ」のように言葉の途中で折り返されないようにする。
// ビルドしたHTMLの本文に、BudouX（Google製）で文節の区切りを調べて <wbr> を入れる。
// CSS（global.css の .budoux）で「区切り以外では折り返さない」ようにしているので、
// Safari・Chrome・スマホのどのブラウザでも、文節の切れ目で改行される。
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseHTML } from 'linkedom';
import { HTMLProcessingParser, jaModel } from 'budoux';

// カタカナ3文字以上 + 漢字 の境目
// 漢字2字以上→カタカナ3字以上の境目（「経営シミュレーション」の「経営｜シミュレーション」）でも折り返せるようにする
// （スマホの大きな見出しで「「実践型経営シミュレーション」が1かたまりのまま入りきらず、語の途中で切れていた）
const KATA_KANJI = /[ァ-ヶー]{3}[一-龯]|[一-龯]{2}[ァ-ヶー]{3}/;
const KATA_KANJI_SPLIT = /(?<=[ァ-ヶー]{3})(?=[一-龯])|(?<=[一-龯]{2})(?=[ァ-ヶー]{3})/;

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

export default function budoux() {
  return {
    name: 'budoux-line-breaks',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        let count = 0;
        for await (const file of htmlFiles(fileURLToPath(dir))) {
          const html = await readFile(file, 'utf8');
          const { document } = parseHTML(html);
          const parser = new HTMLProcessingParser(jaModel, { className: 'budoux', separator: document.createElement('wbr') });
          parser.applyToElement(document.body);
          // 「シミュレーション研修」のようにカタカナ語のあとに漢字が続く所も区切りにする
          // （BudouX はひとまとまりにするため、狭い画面で「シミュレーション研／修」と切れていた）
          const walker = document.createTreeWalker(document.body, 4 /* テキスト */);
          const texts = [];
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            if (!n.parentElement?.closest('script, style, title, textarea') && KATA_KANJI.test(n.textContent)) texts.push(n);
          }
          for (const n of texts) {
            const parts = n.textContent.split(KATA_KANJI_SPLIT);
            n.replaceWith(...parts.flatMap((t, i) => (i ? [document.createElement('wbr'), t] : [t])));
          }
          // 開きかっこ（「『（【）の直後で折り返さないよう、見えない「つなぎ」の文字（U+2060）を入れる
          // （iPhone の Safari では「公開研修「／経営…」のように、かっこだけが行末に残ることがあった）
          const w2 = document.createTreeWalker(document.body, 4 /* テキスト */);
          for (let n = w2.nextNode(); n; n = w2.nextNode()) {
            if (!n.parentElement?.closest('script, style, title, textarea') && /[「『（【〈《]/.test(n.textContent)) n.textContent = n.textContent.replace(/([「『（【〈《])(?!\u2060)/g, '$1\u2060');
          }
          await writeFile(file, '<!DOCTYPE html>' + document.documentElement.outerHTML);
          count++;
        }
        logger.info(`文節の区切りを ${count} ページに入れました`);
      },
    },
  };
}
