import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitepress";
import { sysmlGrammar } from "./sysml-grammar";

const REPO = "https://github.com/modelith/modelith";
const SPONSORS = "https://github.com/sponsors/modelith";
/** GitHub Sponsors のハートの印（VitePress の標準の印に無いため、SVG で持つ）。 */
const SPONSORS_ICON =
  '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.625 1.499c-2.32 0-4.354 1.203-5.625 3.03-1.271-1.827-3.305-3.03-5.625-3.03C3.129 1.499 0 4.253 0 8.249c0 4.275 3.068 7.847 5.828 10.227a33.14 33.14 0 0 0 5.616 3.876l.028.017.008.003-.001.003c.163.085.342.126.521.125.179.001.358-.041.521-.125l-.001-.003.008-.003.028-.017a33.14 33.14 0 0 0 5.616-3.876C20.932 16.096 24 12.524 24 8.249c0-3.996-3.129-6.75-6.375-6.75zm-.919 15.275a30.766 30.766 0 0 1-4.703 3.316l-.004-.002-.004.002a30.955 30.955 0 0 1-4.703-3.316c-2.677-2.307-5.047-5.298-5.047-8.523 0-2.754 2.121-4.5 4.125-4.5 2.06 0 3.914 1.479 4.544 3.684.143.495.596.797 1.086.796.49.001.943-.302 1.085-.796.63-2.205 2.484-3.684 4.544-3.684 2.004 0 4.125 1.746 4.125 4.5 0 3.225-2.37 6.216-5.048 8.523z"/></svg>';
/** 安定版（/）のマニュアルが説明している版。 */
const STABLE = "0.2";
/** プレビュー版（/next/）のマニュアルが説明している版。 */
const NEXT = "0.3";

/**
 * 見出しのアンカー（id）を作る。VitePress の既定と同じ規則で作り、最後に NFC に戻す。
 * 既定のままだと、濁点・半濁点を含む見出し（「ブラウザ」など）の id が分解された文字（NFD）のまま残り、
 * Markdown のリンク（NFC）と一致しないため。
 *
 * @param s 見出しの文字列
 * @returns アンカー（例：「3. 図で関係を足す」→「_3-図で関係を足す」）
 */
function slugify(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[\u0300-\u036F]/g, "")
    .replace(/[\u0000-\u001f]/g, "")
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/^(\d)/, "_$1")
    .toLowerCase()
    .normalize("NFC");
}

// リリースノートは新しい順に並べる
const RELEASES = ["0.3.0-rc.2", "0.3.0-rc.1", "0.3.0-beta.1", "0.3.0-alpha.3", "0.3.0-alpha.2", "0.3.0-alpha.1", "0.2.1", "0.2.0", "0.2.0-rc.2", "0.2.0-rc.1", "0.1.0", "0.2.0-beta.5", "0.2.0-beta.4", "0.2.0-beta.3", "0.2.0-beta.2", "0.2.0-beta.1", "0.2.0-alpha.4", "0.2.0-alpha.3", "0.2.0-alpha.2", "0.1.0-rc.4", "0.1.0-rc.3", "0.1.0-rc.2", "0.1.0-rc.1", "0.1.0-beta.6", "0.1.0-beta.5", "0.1.0-beta.4", "0.1.0-beta.3", "0.1.0-beta.2", "0.1.0-beta.1", "0.1.0-alpha.10", "0.1.0-alpha.9", "0.1.0-alpha.8", "0.1.0-alpha.7", "0.1.0-alpha.6", "0.1.0-alpha.5", "0.1.0-alpha.4", "0.1.0-alpha.2"];

/** 英語の部分があるリリースノート（0.3.0-rc.2 から）。英語版のサイドバーに並べる。 */
const RELEASES_EN = ["0.3.0-rc.2"];

/** 英語版にあるページ（docs/en からの相対パス）。言語の切り替え（theme/langs.ts）で、英語版の無いページを見分けるのに使う。 */
const EN_PAGES = readdirSync(fileURLToPath(new URL("../en", import.meta.url)), { recursive: true, encoding: "utf8" })
  .map((f) => f.replaceAll("\\", "/"))
  .filter((f) => f.endsWith(".md"));

/** サイトの言語。root は日本語版（/）、en は英語版（/en/）。 */
type Lang = "root" | "en";

/** サイドバーの言葉（日本語・英語）。 */
const SIDEBAR_TEXT = {
  root: {
    guide: "ガイド",
    whatIs: "Modelith とは",
    start: "はじめての図（図だけで作る）",
    text: "テキストで書く・行き来する",
    screen: "画面の見方",
    files: "ファイルとフォルダ",
    plugins: "チェックルールとプラグイン",
    ai: "AI と使う（MCP）",
    faq: "よくある質問・困ったとき",
    diagrams: "図",
    kinds: "図の種類と開き方",
    traceability: "トレーサビリティとフェーズ",
    block: "ブロック定義図",
    control: "制御ループ",
    internal: "内部ブロック図",
    behavior: "振る舞い",
    sequence: "シーケンス図",
    activity: "アクティビティ図",
    state: "状態遷移図",
    all: "すべて",
    create: "新しい図を作成する",
    editing: "図の操作とエクスポート",
    basics: "書き方入門",
    support: "対応している書き方",
    about: "このプロジェクトについて",
    releases: "リリースノート",
    roadmap: "ロードマップ",
    license: "ライセンスと商標",
    privacy: "プライバシー",
    sponsor: "支援する",
  },
  en: {
    guide: "Guide",
    whatIs: "What is Modelith?",
    start: "Your first diagram",
    text: "Writing in text",
    screen: "Around the screen",
    files: "Files and folders",
    plugins: "Check rules and plugins",
    ai: "Using with AI (MCP)",
    faq: "FAQ and troubleshooting",
    diagrams: "Diagrams",
    kinds: "Kinds of diagrams",
    traceability: "Traceability and phases",
    block: "Block definition diagram",
    control: "Control loop",
    internal: "Internal block diagram",
    behavior: "Behavior",
    sequence: "Sequence diagram",
    activity: "Activity diagram",
    state: "State machine diagram",
    all: "All",
    create: "Creating a new diagram",
    editing: "Editing and exporting",
    basics: "Introduction to the text",
    support: "Supported syntax",
    about: "About this project",
    releases: "Release notes",
    roadmap: "Roadmap",
    license: "License and trademarks",
    privacy: "Privacy",
    sponsor: "Support Modelith",
  },
};

/**
 * 版ごとに持つページ（ガイド・図・SysML v2）のサイドバー。安定版は /、プレビュー版は /next/ の下に同じ並びで置く（英語版は /en/ の下に同じ形）。
 *
 * @param lang 言語
 * @param version 版のパスの前置き（安定版は ""、プレビュー版は "/next"）
 * @param withAi 「AI と使う（MCP）」のページを載せるか（0.3 から。安定版が 0.3 になったら、安定版でも true にする）
 * @returns サイドバーの節
 * @example
 * versionedSidebar("root", "/next", true)[0].items[0].link // → "/next/guide/what-is-modelith"
 * versionedSidebar("en", "/next", true)[0].items[0].link   // → "/en/next/guide/what-is-modelith"
 */
function versionedSidebar(lang: Lang, version: string, withAi = false) {
  const t = SIDEBAR_TEXT[lang];
  const p = (lang === "en" ? "/en" : "") + version;
  return [
    {
      text: t.guide,
      items: [
        { text: t.whatIs, link: `${p}/guide/what-is-modelith` },
        { text: t.start, link: `${p}/guide/getting-started` },
        { text: t.text, link: `${p}/guide/text-and-diagram` },
        { text: t.screen, link: `${p}/guide/screen` },
        { text: t.files, link: `${p}/guide/files` },
        { text: t.plugins, link: `${p}/guide/plugins` },
        ...(withAi ? [{ text: t.ai, link: `${p}/guide/ai` }] : []),
        { text: t.faq, link: `${p}/guide/faq` },
      ],
    },
    {
      text: t.diagrams,
      items: [
        { text: t.kinds, link: `${p}/diagrams/` },
        { text: t.traceability, link: `${p}/diagrams/traceability` },
        { text: t.block, link: `${p}/diagrams/block-definition` },
        { text: t.control, link: `${p}/diagrams/control-loop` },
        { text: t.internal, link: `${p}/diagrams/internal-block` },
        { text: t.behavior, link: `${p}/diagrams/behavior` },
        { text: t.sequence, link: `${p}/diagrams/sequence` },
        { text: t.activity, link: `${p}/diagrams/activity` },
        { text: t.state, link: `${p}/diagrams/state-machine` },
        { text: t.all, link: `${p}/diagrams/all` },
        { text: t.create, link: `${p}/diagrams/create-diagram` },
        { text: t.editing, link: `${p}/diagrams/editing` },
      ],
    },
    {
      text: "SysML v2",
      items: [
        { text: t.basics, link: `${p}/sysml/basics` },
        { text: t.support, link: `${p}/sysml/support` },
      ],
    },
  ];
}

/**
 * 版に関係なく 1 つだけ持つページ（リリースノート・ロードマップ・ライセンスなど）のサイドバーの節。
 *
 * @param lang 言語
 * @returns サイドバーの節（リリースノートは、その言語で読める版だけを並べる）
 */
function aboutSidebar(lang: Lang) {
  const t = SIDEBAR_TEXT[lang];
  const p = lang === "en" ? "/en" : "";
  const versions = lang === "en" ? RELEASES_EN : RELEASES;
  return {
    text: t.about,
    items: [
      { text: t.releases, link: `${p}/releases/`, collapsed: true, items: versions.map((v) => ({ text: v, link: `${p}/releases/v${v}` })) },
      { text: t.roadmap, link: `${p}/roadmap` },
      { text: t.license, link: `${p}/license` },
      { text: t.privacy, link: `${p}/privacy` },
      { text: t.sponsor, link: `${p}/sponsor` },
    ],
  };
}

const EDIT_PATTERN = "https://github.com/modelith/modelith.github.io/edit/main/docs/:path";
const COPYRIGHT = "Copyright © 2026 The Modelith Authors";

export default defineConfig({
  title: "Modelith",
  titleTemplate: ":title | Modelith",
  base: "/",
  cleanUrls: true,
  lastUpdated: true,
  markdown: {
    // ```sysml のコードブロックに色を付ける
    languages: [sysmlGrammar as never],
    anchor: { slugify },
  },
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/logo.svg" }],
    ["meta", { name: "theme-color", content: "#16293F" }],
  ],
  vite: {
    define: { __EN_PAGES__: JSON.stringify(EN_PAGES) },
    resolve: {
      // 言語の切り替えのリンク先を、このサイトの決まり（theme/langs.ts）で決める
      alias: [{ find: /^\.{1,2}\/composables\/langs$/, replacement: fileURLToPath(new URL("./theme/langs.ts", import.meta.url)) }],
    },
  },
  // 2 つの言語に共通の設定
  themeConfig: {
    logo: "/logo.svg",
    // サイドバーの版の切り替え（VersionSwitch）に出す版
    manualVersions: { stable: STABLE, next: NEXT },
    externalLinkIcon: true,
    search: {
      provider: "local",
      options: {
        // プレビュー版のページは、検索の結果で安定版のページと見分けられるように、見出しに「（プレビュー版）」を付ける
        _render(src, env, md) {
          const html = md.render(src, env);
          const path = env.relativePath;
          if (path.startsWith("next/")) return html.replace(/(<h1[^>]*>)/, "$1（プレビュー版）");
          if (path.startsWith("en/next/")) return html.replace(/(<h1[^>]*>)/, "$1(Preview) ");
          return html;
        },
        locales: {
          root: {
            translations: {
              button: { buttonText: "検索", buttonAriaLabel: "検索" },
              modal: {
                displayDetails: "詳しく表示",
                resetButtonTitle: "検索語を消す",
                backButtonTitle: "検索を閉じる",
                noResultsText: "見つかりませんでした",
                footer: { selectText: "選ぶ", selectKeyAriaLabel: "Enter", navigateText: "移動", navigateUpKeyAriaLabel: "上矢印", navigateDownKeyAriaLabel: "下矢印", closeText: "閉じる", closeKeyAriaLabel: "Esc" },
              },
            },
          },
        },
      },
    },
  },
  // 日本語版は /、英語版は /en/
  locales: {
    root: {
      label: "日本語",
      lang: "ja",
      description: "テキストと図を同期して編集できる、オープンソースの SysML v2 モデリングエディタ Modelith の使い方",
      themeConfig: {
        // ナビゲーションは、ドキュメント・リリースノート・ロードマップと「ブラウザで試す」だけにする。
        // マニュアルの版の切り替えはサイドバーの一番上（VersionSwitch）、支援はハートの印とサイドバー・トップページにある
        nav: [
          { text: "ドキュメント", link: "/guide/what-is-modelith", activeMatch: "^/(next/|\\d+\\.\\d+/)?(guide|diagrams|sysml)/" },
          { text: "リリースノート", link: "/releases/", activeMatch: "^/releases/" },
          { text: "ロードマップ", link: "/roadmap" },
          { component: "NavCta" },
        ],
        sidebar: {
          "/next/": [...versionedSidebar("root", "/next", true), aboutSidebar("root")],
          "/0.1/": [...versionedSidebar("root", "/0.1"), aboutSidebar("root")],
          "/": [...versionedSidebar("root", ""), aboutSidebar("root")],
        },
        socialLinks: [
          { icon: "github", link: REPO, ariaLabel: "Modelith の GitHub リポジトリ" },
          { icon: { svg: SPONSORS_ICON }, link: SPONSORS, ariaLabel: "Modelith を GitHub Sponsors で支援する" },
        ],
        editLink: { pattern: EDIT_PATTERN, text: "このページの修正を提案する" },
        footer: {
          message: `このサイトの文章は <a href="https://github.com/modelith/modelith.github.io/blob/main/LICENSE">MIT ライセンス</a>です。Modelith 本体は <a href="${REPO}#license">AGPL-3.0（プラグイン例外付き）</a>です。`,
          copyright: COPYRIGHT,
        },
        outline: { level: [2, 3], label: "このページの内容" },
        docFooter: { prev: "前のページ", next: "次のページ" },
        lastUpdated: { text: "最終更新" },
        darkModeSwitchLabel: "配色",
        lightModeSwitchTitle: "明るい配色にする",
        darkModeSwitchTitle: "暗い配色にする",
        sidebarMenuLabel: "メニュー",
        returnToTopLabel: "ページの先頭へ",
        langMenuLabel: "言語（Language）",
        notFound: {
          title: "ページが見つかりません",
          quote: "URL が変わったか、ページが削除された可能性があります。",
          linkLabel: "ホームへ戻る",
          linkText: "ホームへ戻る",
        },
      },
    },
    en: {
      label: "English",
      lang: "en",
      description: "How to use Modelith, an open source SysML v2 modeling editor that keeps text and diagrams in sync",
      themeConfig: {
        nav: [
          { text: "Docs", link: "/en/guide/what-is-modelith", activeMatch: "^/en/(next/|\\d+\\.\\d+/)?(guide|diagrams|sysml)/" },
          { text: "Release notes", link: "/en/releases/", activeMatch: "^/en/releases/" },
          { text: "Roadmap", link: "/en/roadmap" },
          { component: "NavCta" },
        ],
        sidebar: {
          "/en/next/": [...versionedSidebar("en", "/next", true), aboutSidebar("en")],
          "/en/": [...versionedSidebar("en", ""), aboutSidebar("en")],
        },
        socialLinks: [
          { icon: "github", link: REPO, ariaLabel: "Modelith on GitHub" },
          { icon: { svg: SPONSORS_ICON }, link: SPONSORS, ariaLabel: "Support Modelith on GitHub Sponsors" },
        ],
        editLink: { pattern: EDIT_PATTERN, text: "Suggest a change to this page" },
        footer: {
          message: `The text of this site is under the <a href="https://github.com/modelith/modelith.github.io/blob/main/LICENSE">MIT License</a>. Modelith itself is under <a href="${REPO}#license">AGPL-3.0 with a plugin exception</a>.`,
          copyright: COPYRIGHT,
        },
        outline: { level: [2, 3], label: "On this page" },
        langMenuLabel: "Language（言語）",
      },
    },
  },
});
