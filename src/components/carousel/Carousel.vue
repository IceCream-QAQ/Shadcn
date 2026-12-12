<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { CarouselEmits, CarouselProps, WithClassAsProps } from "./interface.js"
import { cn } from "../../lib/cn.js"
import { useProvideCarousel } from "./useCarousel.js"
import type { PanelItem } from "../../lib/collection.js"
import { ContentOutlet } from "../../lib/render-content.js"
import CarouselContent from "./CarouselContent.vue"
import CarouselItem from "./CarouselItem.vue"
import CarouselPrevious from "./CarouselPrevious.vue"
import CarouselNext from "./CarouselNext.vue"

import { declarationNodes, RenderNodes } from "../../lib/declaration-nodes.js"
import { DisplayContent } from "../../lib/display.js"

defineOptions({ name: "SCarousel" })

const props = withDefaults(defineProps<CarouselProps & WithClassAsProps & { locale?: LocaleValue; items?: readonly PanelItem[]; previousLabel?: string; nextLabel?: string; controls?: boolean }>(), {
  orientation: "horizontal",
  controls: true,
})
const { pack } = useComponentLocale(() => props.locale)
const emits = defineEmits<CarouselEmits>()

const { canScrollNext, canScrollPrev, carouselApi, carouselRef, orientation, scrollNext, scrollPrev, index } = useProvideCarousel(props, emits)

defineExpose({
  canScrollNext,
  canScrollPrev,
  carouselApi,
  carouselRef,
  orientation,
  scrollNext,
  scrollPrev,
})

function onKeyDown(event: KeyboardEvent) {
  const prevKey = props.orientation === "vertical" ? "ArrowUp" : "ArrowLeft"
  const nextKey = props.orientation === "vertical" ? "ArrowDown" : "ArrowRight"

  if (event.key === prevKey) {
    event.preventDefault()
    scrollPrev()

    return
  }

  if (event.key === nextKey) {
    event.preventDefault()
    scrollNext()
  }
}
</script>

<template>
  <div
    data-sv-ui
    data-slot="carousel"
    :class="cn('sv:relative', orientation === 'vertical' && 'sv:h-40', props.class)"
    role="region"
    :aria-roledescription="pack.reka.carouselRoleDescription"
    tabindex="0"
    @keydown="onKeyDown"
  >
    <CarouselContent>
      <RenderNodes v-if="$slots.default" :nodes="declarationNodes($slots.default({ index, scrollNext, scrollPrev, canScrollNext, canScrollPrev, carouselApi, carouselRef, orientation }), [CarouselItem])" />
      <template v-else>
        <CarouselItem v-for="item in items" :key="item.value">
          <slot name="item" :item="item">
            <ContentOutlet v-if="item.content != null" :content="item.content" :scope="{ item }" />
            <DisplayContent v-else :value="item.label" />
          </slot>
        </CarouselItem>
      </template>
    </CarouselContent>
    <template v-if="controls">
      <CarouselPrevious :aria-label="previousLabel"><template v-if="$slots.prev" #default><slot name="prev" :index="index" /></template></CarouselPrevious>
      <CarouselNext :aria-label="nextLabel"><template v-if="$slots.next" #default><slot name="next" :index="index" /></template></CarouselNext>
    </template>
  </div>
</template>
