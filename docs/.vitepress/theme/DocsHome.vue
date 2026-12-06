<template>
  <main class="docs-home">
    <div class="home-wrap">
      <header class="home-hero">
        <div class="home-intro">
          <h1>Shadcn for Vue.<span>组件使用手册</span></h1>
          <p>浏览 {{ total }} 组 Vue 3 组件，从表单、导航到数据展示。在示例中试用交互，查阅对应的源码与 TypeScript API。</p>
          <div class="home-actions">
            <s-button as="a" :href="withBase('/components/')" size="lg"><layout-grid aria-hidden="true" />组件目录</s-button>
            <s-button as="a" :href="withBase('/guide/getting-started.html')" variant="outline" size="lg"><terminal aria-hidden="true" />快速启动</s-button>
          </div>
        </div>
        <style-specs :sample="gallery" />
      </header>

      <div ref="gallery" class="showcase">
        <showcase-examples />
        <showcase-components />
      </div>
      <footer class="home-footer">
        <span>@icecreamqaq/shadcn · Vue 3 组件文档</span>
        <a :href="sourceLink" target="_blank" rel="noreferrer">在 GitHub 查看源码 <span aria-hidden="true">↗</span></a>
      </footer>
      <client-only><s-toaster position="bottom-right" close-button /></client-only>
    </div>
  </main>
</template>

<script setup lang="ts">
import { LayoutGrid, Terminal } from '@lucide/vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SToaster } from '@icecreamqaq/shadcn/sonner'
import { useData, withBase } from 'vitepress'
import { onMounted, useTemplateRef } from 'vue'
import { data as groups } from '../../catalog/directory.data'
import StyleSpecs from './showcase/StyleSpecs.vue'
import ShowcaseExamples from './showcase/Examples.vue'
import ShowcaseComponents from './showcase/Components.vue'
import './showcase/showcase.css'

const gallery = useTemplateRef<HTMLElement>('gallery')
const { frontmatter } = useData()
const sourceLink = new URL('.vitepress/theme/showcase/', frontmatter.value.githubSource).href.replace('/blob/', '/tree/')

const total = groups.reduce((count, group) => count + group.items.length, 0)
// Old directory bookmarks were rooted at the site entrance.
onMounted(() => {
  const { search, hash } = location
  const params = new URLSearchParams(search)
  if (hash === '#catalog' || groups.some(group => hash === '#group-' + group.id) || params.has('q') || params.has('group'))
    location.replace(withBase('/components/') + search + (hash || '#catalog'))
})
</script>

<style scoped>
:global(.docs-home-page) { --vp-layout-max-width: 83.5rem; }
.docs-home {
  background: color-mix(in srgb, var(--sv-background) 60%, var(--sv-muted));
  color: var(--sv-foreground);
  font-family: var(--sv-font-sans);
}
.home-wrap { max-width: var(--vp-layout-max-width); margin-inline: auto; padding: 0 2rem 6.5rem; }
.home-hero {
  display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  align-items: end; gap: clamp(2rem, 4vw, 4rem); padding-block: clamp(3rem, 5vw, 5rem) clamp(2.75rem, 5vw, 4.5rem);
}
.home-intro h1 {
  margin: 0; font-family: var(--sv-font-heading, var(--sv-font-sans));
  font-size: clamp(2.65rem, 4.6vw, 3.75rem); font-weight: 730; line-height: 1.06; letter-spacing: -.055em;
}
.home-intro h1 span { display: block; margin-top: .15em; color: var(--sv-muted-foreground); font-weight: 640; letter-spacing: -.045em; }
.home-intro p { max-width: 33rem; margin: 1.1rem 0 1.45rem; color: var(--sv-muted-foreground); font-size: 1rem; line-height: 1.75; text-wrap: pretty; }
.home-actions { display: flex; gap: .65rem; flex-wrap: wrap; }
.home-footer { display: flex; justify-content: space-between; flex-wrap: wrap; gap: .65rem; margin-top: 3.5rem; padding-top: 1.75rem; border-top: 1px solid var(--sv-border); color: var(--sv-muted-foreground); font-size: .85rem; }
.home-footer a:hover { color: var(--sv-foreground); text-decoration: underline; }
@media (max-width: 900px) {
  .home-hero { grid-template-columns: 1fr; gap: 1.8rem; align-items: start; }
  .home-intro p { max-width: 38rem; }
}
@media (max-width: 600px) {
  .home-wrap { padding-inline: 1.1rem; }
  .home-hero { padding-block: 2.4rem; }
}
</style>
