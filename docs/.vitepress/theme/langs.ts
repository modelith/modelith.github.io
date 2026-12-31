// 言語の切り替えのリンク先を決める。VitePress の標準の composables/langs を置き換える（config.mts の vite.resolve.alias）。
// 標準は、もう一方の言語の同じパスへそのまま移る。このサイトには英語版の無いページ（以前の版のマニュアルと、日本語だけの
// リリースノート）があるので、そのページからは、いちばん近い英語のページへ移る。
// 見出しのアンカーは言語ごとに違うので、リンクには付けない。
import { computed } from "vue";
import { useData } from "vitepress";

/** 英語版にあるページ（docs/en からの相対パス。config.mts の vite.define で渡す）。 */
declare const __EN_PAGES__: string[];

/**
 * 日本語版のページに当たる、英語版のページのパス。
 *
 * @param page 日本語版のページ（docs からの相対パス）
 * @param pages 英語版にあるページ（docs/en からの相対パス）
 * @returns 同じページがあればそのパス、無ければ安定版の同じページ・同じフォルダの一覧・トップページの順に探したもの
 * @example
 * enPage("guide/files.md", ["index.md", "guide/files.md"])            // → "guide/files.md"
 * enPage("0.1/guide/files.md", ["index.md", "guide/files.md"])        // → "guide/files.md"
 * enPage("releases/v0.1.0.md", ["index.md", "releases/index.md"])     // → "releases/index.md"
 */
export function enPage(page: string, pages: string[]): string {
  const stable = page.replace(/^\d+\.\d+\//, "");
  const index = stable.replace(/[^/]*$/, "index.md");
  return [page, stable, index].find((p) => pages.includes(p)) ?? "index.md";
}

/**
 * 言語の切り替えに出すリンクと、いまの言語。形は VitePress の標準のものに合わせる。
 *
 * @param opts correspondingLink（同じページへ移るか。false ならトップページへ移る）
 * @returns localeLinks（ほかの言語の名前とリンク）・currentLang（いまの言語の名前とトップページ）
 */
export function useLangs({ correspondingLink = false } = {}) {
  const { site, localeIndex, page } = useData();
  const isEn = computed(() => localeIndex.value === "en");
  const labelOf = (key: string): string => site.value.locales[key]?.label ?? "";
  const currentLang = computed(() => ({ label: labelOf(localeIndex.value), link: isEn.value ? "/en/" : "/" }));
  const localeLinks = computed(() => {
    const to = isEn.value ? "/" : "/en/";
    const rel = page.value.relativePath;
    const target = isEn.value ? rel.replace(/^en\//, "") : enPage(rel, __EN_PAGES__);
    // 見つからないページ（404.md）では、トップページへ移る
    const same = correspondingLink && !page.value.isNotFound;
    const path = same ? target.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "") : "";
    return [{ text: labelOf(isEn.value ? "root" : "en"), link: to + path }];
  });
  return { localeLinks, currentLang };
}
