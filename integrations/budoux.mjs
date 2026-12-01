// 日本語の文章が「最/後には」「お問/い合わせ」のように言葉の途中で折り返されないようにする。
// ビルドしたHTMLの本文に、BudouX（Google製）で文節の区切りを調べて <wbr> を入れる。
// CSS（global.css の .budoux）で「区切り以外では折り返さない」ようにしているので、
// Safari・Chrome・スマホのどのブラウザでも、文節の切れ目で改行される。
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseHTML } from 'linkedom';
import { HTMLProcessingParser, jaModel } from 'budoux';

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
          await writeFile(file, '<!DOCTYPE html>' + document.documentElement.outerHTML);
          count++;
        }
        logger.info(`文節の区切りを ${count} ページに入れました`);
      },
    },
  };
}
