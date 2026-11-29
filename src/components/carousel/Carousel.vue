<script setup lang="ts">
import type { CarouselEmits, CarouselProps, WithClassAsProps } from "./interface.js"
import { cn } from "../../lib/cn.js"
import { useProvideCarousel } from "./useCarousel.js"
import type { CollectionItem } from "../../lib/collection.js"
import { ContentOutlet } from "../../lib/render-content.js"
import CarouselContent from "./CarouselContent.vue"
import CarouselItem from "./CarouselItem.vue"
import CarouselPrevious from "./CarouselPrevious.vue"
import CarouselNext from "./CarouselNext.vue"

defineOptions({ name: "SCarousel" })

const props = withDefaults(defineProps<CarouselProps & WithClassAsProps & { items?: readonly CollectionItem[] }>(), {
  orientation: "horizontal",
})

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
    :class="cn('sv:relative', props.class)"
    role="region"
    aria-roledescription="carousel"
    tabindex="0"
    @keydown="onKeyDown"
  >
    <slot :can-scroll-next :can-scroll-prev :carousel-api :carousel-ref :orientation :scroll-next :scroll-prev :index="index">
      <CarouselContent><CarouselItem v-for="item in items" :key="item.value">
        <slot name="item" :item="item"><ContentOutlet :content="item.content ?? item.label" :scope="{ item }" /></slot>
      </CarouselItem></CarouselContent>
      <CarouselPrevious /><CarouselNext />
    </slot>
  </div>
</template>
