<script setup lang="ts">
// プレビュー版（/next/）と過去の版（/0.1/ など）のマニュアルのページの上に出す帯。
// プレビュー版では安定版の同じページとプレビュー版のアプリへのリンクを、過去の版では安定版の同じページへのリンクを示す。
import { computed } from "vue";
import { useRoute, withBase } from "vitepress";

const route = useRoute();
/** プレビュー版のページか。 */
const isNext = computed(() => route.path.startsWith("/next/"));
/** 過去の版のページなら、その版（例："0.1"）。それ以外は空。 */
const oldVersion = computed(() => /^\/(\d+\.\d+)\//.exec(route.path)?.[1] ?? "");
/** 安定版の同じページのパス。 */
const stablePath = computed(() => route.path.replace(/^\/(next|\d+\.\d+)\//, "/"));
</script>

<template>
  <div v-if="isNext" class="version-banner" role="note">
    これは開発中の次の版（プレビュー版）のマニュアルです。書いてある操作は
    <a href="https://modelith.github.io/modelith/preview/" target="_blank" rel="noreferrer">プレビュー版のアプリ</a>
    で使えます。安定版をお使いの方は、<a :href="withBase(stablePath)">安定版のマニュアル</a>をご覧ください。
  </div>
  <div v-else-if="oldVersion" class="version-banner" role="note">
    これは以前の版（{{ oldVersion }}）のマニュアルです。いまの安定版の使い方は、<a :href="withBase(stablePath)">安定版のマニュアル</a>をご覧ください。
  </div>
</template>

<style scoped>
.version-banner {
  margin: 0 0 24px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-warning-2);
  background: var(--vp-c-warning-soft);
  font-size: 14px;
  line-height: 1.6;
}
.version-banner a {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
