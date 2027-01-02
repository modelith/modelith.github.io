// 日本語版（docs/）と英語版（docs/en/）の更新漏れを見つける。
//
// 使い方:
//   node scripts/check-translations.mjs                       # 確かめる（CI でも動く。漏れがあれば失敗する）
//   node scripts/check-translations.mjs record                # 両方の言語を直したページを、「訳がそろっている」と記録する
//   node scripts/check-translations.mjs record <ページ>…      # 片方だけを直したページ（誤字など、もう一方に直しが要らないもの）を記録する
//
// 確かめること:
//   1. 日本語のページと英語のページが、対で存在する（英語版を作らないものは JA_ONLY）
//   2. 前に訳をそろえたあとで、どちらかの言語が変わっていない（scripts/translations.json に、そろえた時点の中身のハッシュを残す）
//   3. 見出し・表の行・箇条書き・コード・画像・リンク・版の番号がそろっている
//   4. 英語のページの「」の画面の名前が、日本語のページにもある
//   5. 例のモデル（docs/public/examples）が、コメントと説明の文章を除いて同じ
// 訳の意味が合っているかは、機械では分からない。record する前に、人かエージェントが両方を読んで確かめる。

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const RECORD = "scripts/translations.json";

/** 英語版を作らないページ（0.1 のマニュアルと、日本語だけで書かれた 0.3.0-rc.1 までのリリースノート）。 */
const JA_ONLY = [/^0\.1\//, /^releases\/v0\.[12]\./, /^releases\/v0\.3\.0-(alpha\.\d+|beta\.\d+|rc\.1)\.md$/];

/** 形をそろえないページ（英語の一覧は、日本語だけのノートを要約するので形が違う）。 */
const FREE_FORM = [/^releases\/index\.md$/];

/** 英語版にだけある見出しの数（英語で使えるかという質問は、英語版にだけ置く）。 */
const EN_ONLY_HEADINGS = [[/(^|\/)guide\/faq\.md$/, 1]];

/** ページではない文章（TypeScript の中の、言語ごとのかたまり）。 */
const BLOCKS = [
  { name: "theme/home-text.ts", file: "docs/.vitepress/theme/home-text.ts", ja: /^const ja = \{[\s\S]*?^\};/m, en: /^const en: typeof ja = \{[\s\S]*?^\};/m },
  { name: "config.mts SIDEBAR_TEXT", file: "docs/.vitepress/config.mts", ja: /^ {2}root: \{\n {4}guide:[\s\S]*?^ {2}\},/m, en: /^ {2}en: \{\n {4}guide:[\s\S]*?^ {2}\},/m },
];

/**
 * 文章のハッシュ（短くしたもの）。
 *
 * @param text 文章
 * @returns 12 桁の 16 進数
 * @example
 * hashOf("a") // → "ca978112ca1b"
 */
export function hashOf(text) {
  return createHash("sha256").update(text.replaceAll("\r\n", "\n")).digest("hex").slice(0, 12);
}

/**
 * 記録と比べて、どちらの言語が変わったかを見分ける。
 *
 * @param pair いまの日本語と英語の文章（{ ja, en }）
 * @param rec 記録（{ ja, en } のハッシュ。無ければ undefined）
 * @returns "same"（変わっていない）・"new"（記録が無い）・"ja"・"en"（片方だけ変わった）・"both"
 * @example
 * changeOf({ ja: "あ", en: "a" }, undefined) // → "new"
 */
export function changeOf(pair, rec) {
  if (!rec) return "new";
  const ja = hashOf(pair.ja) !== rec.ja;
  const en = hashOf(pair.en) !== rec.en;
  if (ja && en) return "both";
  return ja ? "ja" : en ? "en" : "same";
}

/**
 * ページの形（見出しの段・表の行の数・画像など）を取り出す。リンクは言語の前置きとアンカーを外す。
 *
 * @param text ページの Markdown
 * @returns 形の名前から値への対応
 * @example
 * shapeOf("# A\n[b](/en/guide/files#x)").links // → ["/guide/files"]
 */
export function shapeOf(text) {
  const body = text.replace(/^---\n[\s\S]*?\n---\n/, "");
  const fences = [...body.matchAll(/^ *```(\w*)[^\n]*\n[\s\S]*?^ *```/gm)].map((m) => m[1]);
  const prose = body.replace(/^ *```[\s\S]*?^ *```/gm, "");
  const set = (re, f = (x) => x) => [...new Set([...prose.matchAll(re)].map((m) => f(m[1])))].sort();
  return {
    headings: [...prose.matchAll(/^(#+) /gm)].map((m) => m[1].length),
    rows: [...prose.matchAll(/^ *\|/gm)].length,
    items: [...prose.matchAll(/^ *(?:[-*]|\d+\.) /gm)].length,
    fences,
    images: set(/(\/images\/[^\s")]+)/g),
    links: set(/(?:\]\(|href=")(\/[^)"\s]*)/g, (l) => l.replace(/#.*$/, "").replace(/^\/en(?=\/)/, "").replace(/^\/examples\/en\//, "/examples/")).filter((l) => l && !l.startsWith("/images/")),
    versions: set(/(\d+\.\d+\.\d+(?:-[a-z]+\.\d+)?)/g),
  };
}

/**
 * 日本語と英語のページの形と、画面の名前を比べる。
 *
 * @param page ページ（docs からの相対パス）
 * @param ja 日本語の Markdown
 * @param en 英語の Markdown
 * @returns 違いの説明（無ければ空）
 * @example
 * compareShape("a.md", "# あ\n## い", "# A") // → ["見出しの段：日本語 [1,2]、英語 [1]"]
 */
export function compareShape(page, ja, en) {
  if (FREE_FORM.some((re) => re.test(page))) return [];
  const names = { headings: "見出しの段", rows: "表の行の数", items: "箇条書きの数", fences: "コードの言語", images: "画像", links: "リンク", versions: "版の番号" };
  const extra = EN_ONLY_HEADINGS.find(([re]) => re.test(page))?.[1] ?? 0;
  const [a, b] = [shapeOf(ja), shapeOf(en)];
  const out = [];
  for (const [key, name] of Object.entries(names)) {
    if (key === "headings" && extra && b.headings.length === a.headings.length + extra) continue;
    // 英語版は、画面が日本語であることの案内などで、リンクや版の番号が増えてよい。減ってはいけない
    const more = key === "links" || key === "versions";
    const same = more ? a[key].every((x) => b[key].includes(x)) : JSON.stringify(a[key]) === JSON.stringify(b[key]);
    if (same) continue;
    const lost = more ? a[key].filter((x) => !b[key].includes(x)) : null;
    out.push(lost ? `${name}：英語に無いもの ${JSON.stringify(lost)}` : `${name}：日本語 ${JSON.stringify(a[key])}、英語 ${JSON.stringify(b[key])}`);
  }
  const labels = [...new Set([...en.matchAll(/「([^「」]+)」/g)].map((m) => m[1]))].filter((l) => !ja.includes(l));
  if (labels.length) out.push(`画面の名前：日本語のページに無いもの ${JSON.stringify(labels)}`);
  return out;
}

/**
 * 例のモデルから、コメントと説明の文章を除く。
 *
 * @param text SysML v2 のテキスト
 * @returns 文章を除いたテキスト
 * @example
 * modelOnly("part def A; // 部品") // → "part def A; "
 */
export function modelOnly(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, "/**/").replace(/\/\/.*$/gm, "");
}

/**
 * 日本語だけ・英語だけのページを見つける。
 *
 * @param ja 日本語のページ（相対パス）の一覧
 * @param en 英語のページの一覧
 * @returns 問題の説明
 * @example
 * unpaired(["a.md", "0.1/b.md"], []) // → ["a.md：英語版がありません"]
 */
export function unpaired(ja, en) {
  return [
    ...ja.filter((p) => !en.includes(p) && !JA_ONLY.some((re) => re.test(p))).map((p) => `${p}：英語版がありません`),
    ...en.filter((p) => !ja.includes(p)).map((p) => `${p}：日本語版がありません`),
  ];
}

/**
 * 訳をそろえる対象（ページ・例のモデル・画面の部品の文章）を、ファイルから集める。
 *
 * @param root リポジトリのパス
 * @returns pages（{ ja, en } の一覧）・pairs（名前から { ja, en } の文章への Map）
 */
export function collect(root) {
  const docs = join(root, "docs");
  const list = (dir, ext) => readdirSync(dir, { recursive: true, encoding: "utf8" }).map((f) => f.replaceAll("\\", "/")).filter((f) => f.endsWith(ext));
  const read = (...p) => readFileSync(join(...p), "utf8");
  const pages = { ja: list(docs, ".md").filter((f) => !/^(en|public|\.vitepress)\//.test(f)), en: list(join(docs, "en"), ".md") };
  const pairs = new Map();
  for (const p of pages.ja.filter((f) => pages.en.includes(f)).sort()) pairs.set(p, { ja: read(docs, p), en: read(docs, "en", p) });
  const ex = join(docs, "public/examples");
  const examples = { ja: list(ex, ".sysml").filter((f) => !f.startsWith("en/")), en: list(join(ex, "en"), ".sysml") };
  for (const f of examples.ja.filter((x) => examples.en.includes(x))) pairs.set(`examples/${f}`, { ja: read(ex, f), en: read(ex, "en", f) });
  for (const b of BLOCKS) {
    const text = read(root, b.file);
    const [ja, en] = [b.ja.exec(text)?.[0], b.en.exec(text)?.[0]];
    if (!ja || !en) throw new Error(`${b.file} に、日本語と英語の文章のかたまりが見つかりません（scripts/check-translations.mjs の BLOCKS）`);
    pairs.set(b.name, { ja, en });
  }
  const named = (l) => l.map((f) => `examples/${f}`);
  return { pages: { ja: [...pages.ja, ...named(examples.ja)], en: [...pages.en, ...named(examples.en)] }, pairs };
}

/**
 * 更新漏れをすべて確かめる。
 *
 * @param data collect の結果
 * @param record 記録（名前から { ja, en } のハッシュへの対応）
 * @returns 問題の説明（無ければ空）
 */
export function check({ pages, pairs }, record) {
  const problems = unpaired(pages.ja, pages.en);
  const why = { new: "訳がそろっているという記録がありません", ja: "日本語だけが変わりました。英語版も直してください", en: "英語だけが変わりました。日本語版も直してください", both: "両方の言語が変わりました。訳を読み比べて、記録してください" };
  for (const [name, pair] of pairs) {
    const change = changeOf(pair, record[name]);
    if (change !== "same") problems.push(`${name}：${why[change]}`);
    if (name.endsWith(".md")) problems.push(...compareShape(name, pair.ja, pair.en).map((m) => `${name}：${m}`));
    if (name.endsWith(".sysml") && modelOnly(pair.ja) !== modelOnly(pair.en)) problems.push(`${name}：モデルの中身が違います`);
  }
  problems.push(...Object.keys(record).filter((n) => !pairs.has(n)).map((n) => `${n}：記録だけが残っています（record で消えます）`));
  return problems;
}

/**
 * 記録を新しくする。片方だけ変わったものは、名前で指定されたときだけ記録する。
 *
 * @param pairs 名前から { ja, en } の文章への Map
 * @param record いまの記録
 * @param only 片方だけの変更でも記録する名前
 * @returns record（新しい記録）・skipped（片方だけ変わったので記録しなかった名前）
 */
export function nextRecord(pairs, record, only) {
  const out = {};
  const skipped = [];
  for (const [name, pair] of pairs) {
    const change = changeOf(pair, record[name]);
    if ((change === "ja" || change === "en") && !only.includes(name)) {
      out[name] = record[name];
      skipped.push(name);
    } else out[name] = { ja: hashOf(pair.ja), en: hashOf(pair.en) };
  }
  return { record: out, skipped };
}

/**
 * 記録を読む。
 *
 * @param root リポジトリのパス
 * @returns 記録（ファイルが無ければ空）
 */
export function readRecord(root) {
  const p = join(root, RECORD);
  return existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : {};
}

/**
 * 記録を書く。食い違いが起きにくいように、1 ページを 1 行にして名前の順に並べる。
 *
 * @param root リポジトリのパス
 * @param record 記録
 */
export function writeRecord(root, record) {
  const lines = Object.keys(record).sort().map((n) => `  ${JSON.stringify(n)}: ${JSON.stringify(record[n])}`);
  writeFileSync(join(root, RECORD), `{\n${lines.join(",\n")}\n}\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [mode, ...names] = process.argv.slice(2);
  const data = collect(ROOT);
  if (mode === "record") {
    const unknown = names.filter((n) => !data.pairs.has(n));
    if (unknown.length) {
      console.error(`見つかりません：${unknown.join("、")}（docs からの相対パスで書きます。例：guide/files.md）`);
      process.exit(1);
    }
    const { record, skipped } = nextRecord(data.pairs, readRecord(ROOT), names);
    writeRecord(ROOT, record);
    for (const n of skipped) console.log(`${n}：片方の言語だけが変わっているので、記録しませんでした`);
  }
  const problems = check(data, readRecord(ROOT));
  for (const p of problems) console.error(p);
  if (problems.length) {
    console.error(`\n日本語版と英語版に ${problems.length} 件の違いがあります。直して読み比べたら、npm run translations:record で記録します（README の「マニュアルの言語」）。`);
    process.exit(1);
  }
  console.log(`日本語版と英語版はそろっています（${data.pairs.size} 組）`);
}
