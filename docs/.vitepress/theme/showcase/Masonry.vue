<template>
  <div ref="grid" class="show-masonry"><slot /></div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

const grid = useTemplateRef<HTMLElement>('grid')
let observer: ResizeObserver | undefined
let frame = 0

onMounted(() => {
  const container = grid.value!
  const cards = Array.from(container.children) as HTMLElement[]
  // Keep the source and focus order when cards move between one, two and three columns.
  function pack() {
    const gap = parseFloat(getComputedStyle(container).columnGap)
    const spans = cards.map(card => String(Math.ceil((card.getBoundingClientRect().height + gap) / 2)))
    cards.forEach((card, index) => {
      if (card.style.getPropertyValue('--show-rows') !== spans[index])
        card.style.setProperty('--show-rows', spans[index])
    })
    container.dataset.packed = ''
  }
  function schedule() {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(pack)
  }
  pack()
  observer = new ResizeObserver(schedule)
  cards.forEach(card => observer!.observe(card))
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
})
</script>

<style scoped>
.show-masonry { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: start; gap: var(--show-gap); }
@media (max-width: 1127px) { .show-masonry { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 748px) {
  .show-masonry[data-packed] { grid-auto-rows: 2px; grid-auto-flow: row dense; row-gap: 0; }
  .show-masonry[data-packed] > :deep(*) { grid-row-end: span var(--show-rows); }
}
@media (max-width: 747px) { .show-masonry { grid-template-columns: minmax(0, 1fr); } }
</style>
