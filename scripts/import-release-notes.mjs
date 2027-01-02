// modelith リポジトリのリリースノート（docs/releases/*.md）を、このサイトのページに写す。
//
// 使い方:
//   node scripts/import-release-notes.mjs [modelith の docs/releases のパス]
//   （既定は ../modelith/docs/releases）
//
// 0.3.0-rc.2 からのノートは、英語の部分・「---」の行・日本語の部分の順に並ぶ（modelith の ADR-0027）。
// 英語の部分は docs/en/releases/ に、1 行目の見出しと日本語の部分は docs/releases/ に写す。
// それより前の日本語だけのノートは、docs/releases/ にだけ写す。
// どのノートにもある「ご注意」「商標」「ライセンス」の節と、最後の問い合わせ先の行は、
// サイトでは「ライセンスと商標」のページに 1 回だけ書くので、写すときに外す。
// 新しいバージョンを足したら、docs/.vitepress/config.mts の RELEASES（英語の部分があれば RELEASES_EN も）と、
// docs/releases/index.md・docs/en/releases/index.md の一覧も更新する。

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = resolve(ROOT, process.argv[2] ?? "../modelith/docs/releases");

/** 言語ごとの、写す先のフォルダ・写さない節の見出し・写さない行の書き出し・ページの末尾の案内。 */
const JA = {
  out: join(ROOT, "docs/releases"),
  drop: new Set(["ご注意", "商標", "ライセンス"]),
  contact: "不具合のご報告やご要望は",
  footer:
    "このノートは [modelith リポジトリ](https://github.com/modelith/modelith/tree/dev/docs/releases) から写したものです。ご注意・商標・ライセンスは [ライセンスと商標](/license) をご覧ください。",
};
const EN = {
  out: join(ROOT, "docs/en/releases"),
  drop: new Set(["Notes", "Trademarks", "License"]),
  contact: "Please send bug reports and requests",
  footer:
    "These notes are copied from the [modelith repository](https://github.com/modelith/modelith/tree/dev/docs/releases). See [License and trademarks](/en/license) for general notes, trademarks and the license.",
};

/**
 * リリースノートを、英語の部分と日本語の部分に分ける。
 *
 * @param text リリースノートの Markdown
 * @returns en は最初の「---」の行の前（「---」の行が無ければ null）、ja は 1 行目の見出しと「---」の行の後ろ（無ければ全体）
 * @example
 * split("# Modelith 0.3.0\n\nSummary.\n\n---\n\n要約。\n")
 * // → { en: "# Modelith 0.3.0\n\nSummary.\n", ja: "# Modelith 0.3.0\n\n要約。\n" }
 * split("# Modelith 0.2.0\n\n要約。\n") // → { en: null, ja: "# Modelith 0.2.0\n\n要約。\n" }
 */
function split(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const sep = lines.indexOf("---");
  if (sep < 0) return { en: null, ja: lines.join("\n") };
  return { en: lines.slice(0, sep).join("\n"), ja: [lines[0], ...lines.slice(sep + 1)].join("\n") };
}

/**
 * リリースノートの本文から、写さない節と最後の問い合わせ先の行を外し、ページの末尾の案内を足す。
 *
 * @param text 1 つの言語のリリースノートの Markdown
 * @param lang 言語ごとの決まり（JA か EN）
 * @returns サイトのページの Markdown
 */
function convert(text, lang) {
  const out = [];
  let drop = false;
  for (const line of text.split("\n")) {
    const h = /^## (.+)$/.exec(line);
    if (h) drop = lang.drop.has(h[1].trim());
    if (drop || line.startsWith(lang.contact)) continue;
    out.push(line);
  }
  while (out.length && out[out.length - 1].trim() === "") out.pop();
  out.push("", "---", "", lang.footer, "");
  return out.join("\n");
}

for (const lang of [JA, EN]) mkdirSync(lang.out, { recursive: true });
for (const f of readdirSync(SRC).filter((f) => /^v.+\.md$/.test(f))) {
  const { en, ja } = split(readFileSync(join(SRC, f), "utf8"));
  writeFileSync(join(JA.out, f), convert(ja, JA));
  console.log(`docs/releases/${f}`);
  if (en === null) continue;
  writeFileSync(join(EN.out, f), convert(en, EN));
  console.log(`docs/en/releases/${f}`);
}
