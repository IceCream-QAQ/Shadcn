<template>
  <s-accordion type="single" default-value="styles" collapsible class="questions">
    <s-accordion-item value="styles" label="在哪里引入组件样式？">
      在应用入口引入一次 @icecreamqaq/shadcn/style.css。
    </s-accordion-item>
    <s-accordion-item value="theme" label="怎样切换深色主题？">
      在 html 元素上切换 sv-dark 类，弹层也会随之换色。
    </s-accordion-item>
  </s-accordion>
</template>

<script setup lang="ts">
import { SAccordion, SAccordionItem } from '@icecreamqaq/shadcn/accordion'
</script>

<style scoped>
.questions { width: min(100%, 26rem); }
</style>
