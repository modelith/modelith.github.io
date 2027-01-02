// ページの言語（日本語版は /、英語版は /en/）を、パスから見分ける。
import { computed } from "vue";
import { useRoute } from "vitepress";

/**
 * いま開いているページの言語と、言語の前置きを外したパス。
 *
 * @returns isEn（英語版か）・prefix（言語のパスの前置き）・path（前置きを外したパス）
 * @example
 * useLocale() // /en/next/guide/ai のとき isEn は true、prefix は "/en"、path は "/next/guide/ai"
 *             // /guide/files のとき isEn は false、prefix は ""、path は "/guide/files"
 */
export function useLocale() {
  const route = useRoute();
  const isEn = computed(() => route.path.startsWith("/en/"));
  const prefix = computed(() => (isEn.value ? "/en" : ""));
  const path = computed(() => (isEn.value ? route.path.slice(3) : route.path));
  return { isEn, prefix, path };
}
