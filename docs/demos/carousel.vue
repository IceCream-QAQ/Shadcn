<template>
  <s-carousel class="agenda" :opts="{ loop: true }" aria-label="本周日程">
    <s-carousel-content>
      <s-carousel-item v-for="event in events" :key="event">
        <div class="slide">{{ event }}</div>
      </s-carousel-item>
    </s-carousel-content>
    <s-carousel-previous aria-label="上一个日程" />
    <s-carousel-next aria-label="下一个日程" />
  </s-carousel>
</template>

<script setup lang="ts">
import { SCarousel, SCarouselContent, SCarouselItem, SCarouselNext, SCarouselPrevious } from '@icecreamqaq/shadcn/carousel'

const events = ['周一 · 需求讨论', '周三 · 设计评审', '周五 · 版本发布']
</script>

<style scoped>
.agenda { width: min(calc(100% - 6rem), 19rem); margin-inline: auto; }
.slide { display: grid; min-height: 7rem; place-items: center; border-radius: var(--sv-radius); background: var(--sv-muted); font-weight: 600; }
</style>
