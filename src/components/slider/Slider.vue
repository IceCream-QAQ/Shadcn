<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { useLocaleRoot } from "../../locale/primitive.js"
import type { SliderRootEmits, SliderRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { SliderRange, SliderRoot as RekaSliderRoot, SliderThumb, SliderTrack, useForwardPropsEmits } from "reka-ui"

defineOptions({ name: "SSlider" })

const props = defineProps<SliderRootProps & { locale?: LocaleValue; class?: HTMLAttributes["class"] }>()
useComponentLocale(() => props.locale)
const SliderRoot = useLocaleRoot(RekaSliderRoot)
const emits = defineEmits<SliderRootEmits>()

const delegatedProps = reactiveOmit(props, "locale", "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <SliderRoot
    data-sv-ui
    v-slot="{ modelValue }"
    data-slot="slider"
    :class="cn(
      'sv:relative sv:flex sv:w-full sv:touch-none sv:items-center sv:select-none sv:data-[disabled]:opacity-50 sv:data-[orientation=vertical]:h-full sv:data-[orientation=vertical]:min-h-44 sv:data-[orientation=vertical]:w-auto sv:data-[orientation=vertical]:flex-col',
      props.class,
    )"
    v-bind="forwarded"
  >
    <SliderTrack
      data-sv-ui
      data-slot="slider-track"
      class="sv:bg-muted sv:relative sv:grow sv:overflow-hidden sv:rounded-[var(--sv-slider-track-radius,calc(infinity*1px))] sv:data-[orientation=horizontal]:h-1.5 sv:data-[orientation=horizontal]:w-full sv:data-[orientation=vertical]:h-full sv:data-[orientation=vertical]:w-1.5"
    >
      <SliderRange
        data-sv-ui
        data-slot="slider-range"
        class="sv:bg-primary sv:absolute sv:data-[orientation=horizontal]:h-full sv:data-[orientation=vertical]:w-full"
      />
    </SliderTrack>

    <SliderThumb
      data-sv-ui
      v-for="(_, key) in modelValue"
      :key="key"
      data-slot="slider-thumb"
      class="sv:bg-white sv:border-primary sv:ring-ring/50 sv:block sv:size-4 sv:shrink-0 sv:rounded-[var(--sv-slider-thumb-radius,calc(infinity*1px))] sv:border-[length:var(--sv-slider-thumb-border-width,1px)] sv:shadow-sm sv:transition-[color,box-shadow] sv:hover:ring-4 sv:focus-visible:ring-4 sv:focus-visible:outline-hidden sv:disabled:pointer-events-none sv:disabled:opacity-50"
    />
  </SliderRoot>
</template>
