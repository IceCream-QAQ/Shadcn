<script setup lang="ts">
import { useComponentLocale } from "../../locale/context.js"
import type { WithClassAsProps } from "./interface.js"
import type { ButtonVariants } from "../button/index.js"
import { ArrowRight } from "@lucide/vue"
import { cn } from "../../lib/cn.js"
import { Button } from "../button/index.js"
import { useCarousel } from "./useCarousel.js"

const { pack } = useComponentLocale()
defineOptions({ name: "SCarouselNext" })

const props = withDefaults(defineProps<{
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
}
& WithClassAsProps>(), {
  variant: "outline",
  size: "icon",
})

const { orientation, canScrollNext, scrollNext } = useCarousel()
</script>

<template>
  <Button
    data-sv-ui
    data-slot="carousel-next"
    :disabled="!canScrollNext"
    :class="cn(
      'sv:absolute sv:size-8 sv:rounded-full',
      orientation === 'horizontal'
        ? 'sv:top-1/2 sv:-right-12 sv:-translate-y-1/2'
        : 'sv:-bottom-12 sv:left-1/2 sv:-translate-x-1/2 sv:rotate-90',
      props.class,
    )"
    :variant="variant"
    :size="size"
    @click="scrollNext"
  >
    <slot>
      <ArrowRight />
      <span data-sv-ui class="sv:sr-only">{{ pack.reka.carouselNext }}</span>
    </slot>
  </Button>
</template>
