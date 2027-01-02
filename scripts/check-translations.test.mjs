// check-translations.mjs と copy-version.mjs の記録の引き継ぎのテスト（node --test）。
import assert from "node:assert/strict";
import { test } from "node:test";
import { changeOf, check, compareShape, hashOf, modelOnly, nextRecord, unpaired } from "./check-translations.mjs";
import { carryRecord } from "./copy-version.mjs";

const pair = { ja: "# あ", en: "# A" };
const rec = { ja: hashOf(pair.ja), en: hashOf(pair.en) };
const data = (p) => ({ pages: { ja: ["a.md"], en: ["a.md"] }, pairs: new Map([["a.md", p]]) });

test("記録のあとで、どちらの言語が変わったかを見分ける", () => {
  assert.equal(changeOf(pair, rec), "same");
  assert.equal(changeOf({ ...pair, ja: "# い" }, rec), "ja");
  assert.equal(changeOf({ ...pair, en: "# B" }, rec), "en");
  assert.equal(changeOf({ ja: "# い", en: "# B" }, rec), "both");
  assert.equal(changeOf(pair, undefined), "new");
});

test("改行の種類だけの違いは、変更とみなさない", () => {
  assert.equal(hashOf("a\r\nb"), hashOf("a\nb"));
});

test("そろっていれば問題は無く、片方だけの変更は知らせる", () => {
  assert.deepEqual(check(data(pair), { "a.md": rec }), []);
  assert.match(check(data({ ...pair, ja: "# い" }), { "a.md": rec })[0], /日本語だけが変わりました/);
  assert.match(check(data({ ...pair, en: "# B" }), { "a.md": rec })[0], /英語だけが変わりました/);
});

test("対になるページが無ければ知らせる。英語版を作らないページは除く", () => {
  assert.deepEqual(unpaired(["a.md", "0.1/guide/a.md", "releases/v0.2.1.md", "releases/v0.3.0-rc.1.md"], []), ["a.md：英語版がありません"]);
  assert.deepEqual(unpaired(["releases/v0.3.0-rc.2.md", "releases/v0.3.0.md"], []).length, 2);
  assert.deepEqual(unpaired([], ["b.md"]), ["b.md：日本語版がありません"]);
});

test("見出し・リンク・画像・版の番号の漏れを見つける", () => {
  const ja = "# あ\n## い\n[う](/guide/files#え)\n![図](/images/a.jpg)\n0.2.1";
  assert.deepEqual(compareShape("a.md", ja, "# A\n## B\n[C](/en/guide/files#d)\n![D](/images/a.jpg)\n0.2.1"), []);
  const out = compareShape("a.md", ja, "# A\n0.2.0").join("\n");
  for (const name of ["見出しの段", "画像", "リンク", "版の番号"]) assert.match(out, new RegExp(name));
});

test("英語のページにだけある画面の名前を知らせる", () => {
  assert.deepEqual(compareShape("a.md", "「保存」を押す", "Press 「保存」 (Save)"), []);
  assert.match(compareShape("a.md", "「保存」を押す", "Press 「保管」 (Save)")[0], /保管/);
});

test("例のモデルは、コメントと説明の文章だけが違ってよい", () => {
  assert.equal(modelOnly("part def A { doc /* あ */ } // い"), modelOnly("part def A { doc /* a */ } // b"));
  assert.notEqual(modelOnly("part def A;"), modelOnly("part def B;"));
});

test("片方だけの変更は、名前を指定したときだけ記録する", () => {
  const pairs = new Map([["a.md", { ...pair, ja: "# い" }]]);
  assert.deepEqual(nextRecord(pairs, { "a.md": rec }, []), { record: { "a.md": rec }, skipped: ["a.md"] });
  assert.equal(nextRecord(pairs, { "a.md": rec }, ["a.md"]).record["a.md"].ja, hashOf("# い"));
});

test("版を写すと、訳がそろっていたページの記録だけを引き継ぐ", () => {
  const before = new Map([["next/guide/a.md", pair], ["next/guide/b.md", { ...pair, ja: "# 直した" }], ["roadmap.md", pair]]);
  const after = new Map([...before, ["guide/a.md", pair], ["guide/b.md", { ...pair, ja: "# 直した" }]]);
  const old = { "next/guide/a.md": rec, "next/guide/b.md": rec, "roadmap.md": rec, "guide/gone.md": rec };
  const out = carryRecord(before, after, old, "next", ".");
  assert.deepEqual(out["guide/a.md"], rec);
  assert.equal(out["guide/b.md"], undefined);
  assert.equal(out["guide/gone.md"], undefined);
  assert.deepEqual(out["roadmap.md"], rec);
});
