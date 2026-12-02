<script setup lang="ts">
import type { WithClassAsProps } from "./interface.js"
import { cn } from "../../lib/cn.js"
import { useCarousel } from "./useCarousel.js"

defineOptions({
  name: "SCarouselContent",
  inheritAttrs: false,
})

const props = defineProps<WithClassAsProps>()

const { carouselRef, orientation } = useCarousel()
</script>

<template>
  <div
    data-sv-ui
    ref="carouselRef"
    data-slot="carousel-content"
    :class="cn('sv:overflow-hidden', orientation === 'vertical' && 'sv:h-full')"
  >
    <div
      data-sv-ui
      :class="
        cn(
          'sv:flex',
          orientation === 'horizontal' ? 'sv:-ml-4' : 'sv:-mt-4 sv:h-full sv:flex-col',
          props.class,
        )"
      v-bind="$attrs"
    >
      <slot />
    </div>
  </div>
</template>
