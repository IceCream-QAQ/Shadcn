<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { MarkerVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { markerVariants } from "./index.js"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import { LayoutContent } from "../../lib/layout-content.js"
import MarkerIcon from "./MarkerIcon.vue"
import MarkerContent from "./MarkerContent.vue"

defineOptions({ name: "SMarker" })

interface Props extends PrimitiveProps {
  variant?: MarkerVariants["variant"]
  class?: HTMLAttributes["class"]
  icon?: RenderContent
}

const props = withDefaults(defineProps<Props>(), {
  as: "div",
})
const has = useHasContent(props)
const layoutParts = [MarkerIcon, MarkerContent]
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="marker"
    :data-variant="variant"
    :as="as"
    :as-child="asChild"
    :class="cn(markerVariants({ variant }), props.class)"
  >
    <slot v-if="asChild" />
    <template v-else>
      <MarkerIcon v-if="has('icon')">
        <slot name="icon"><ContentOutlet :content="icon" /></slot>
      </MarkerIcon>
      <LayoutContent :wrapper="MarkerContent" :parts="layoutParts"><slot /></LayoutContent>
    </template>
  </Primitive>
</template>
