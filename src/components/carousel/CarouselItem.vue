<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { WithClassAsProps } from "./interface.js"
import { cn } from "../../lib/cn.js"
import { useCarousel } from "./useCarousel.js"

import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"

defineOptions({ name: "SCarouselItem" })

const props = defineProps<WithClassAsProps & { locale?: LocaleValue; content?: DisplayAble }>()
const { pack } = useComponentLocale(() => props.locale)
const { orientation } = useCarousel()
</script>

<template>
  <div
    data-sv-ui
    data-slot="carousel-item"
    role="group"
    :aria-roledescription="pack.reka.carouselSlideRoleDescription"
    :class="cn(
      'sv:min-w-0 sv:shrink-0 sv:grow-0 sv:basis-full',
      orientation === 'horizontal' ? 'sv:pl-4' : 'sv:pt-4',
      props.class,
    )"
  >
    <slot name="content"><slot><DisplayContent :value="content" /></slot></slot>
  </div>
</template>
