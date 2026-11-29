<script setup lang="ts">
import type { WithClassAsProps } from "./interface.js"
import { cn } from "../../lib/cn.js"
import { useCarousel } from "./useCarousel.js"

defineOptions({ name: "SCarouselItem" })

const props = defineProps<WithClassAsProps>()

const { orientation } = useCarousel()
</script>

<template>
  <div
    data-sv-ui
    data-slot="carousel-item"
    role="group"
    aria-roledescription="slide"
    :class="cn(
      'sv:min-w-0 sv:shrink-0 sv:grow-0 sv:basis-full',
      orientation === 'horizontal' ? 'sv:pl-4' : 'sv:pt-4',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
