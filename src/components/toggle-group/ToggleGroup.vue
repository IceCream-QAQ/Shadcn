<script setup lang="ts">
import type { VariantProps } from "class-variance-authority"
import type { ToggleGroupRootEmits, ToggleGroupRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { toggleVariants } from "../toggle/index.js"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ToggleGroupRoot, useForwardPropsEmits } from "reka-ui"
import { provide } from "vue"

import type { DisplayAble } from "../../lib/display-able.js"
import type { CollectionItem } from "../../lib/collection.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import ToggleGroupItem from "./ToggleGroupItem.vue"

defineOptions({ name: "SToggleGroup" })

type ToggleGroupVariants = VariantProps<typeof toggleVariants>

const props = withDefaults(defineProps<ToggleGroupRootProps & {
  options?: readonly CollectionItem<string | number, DisplayAble>[]; renderLabel?: RenderContent<{ item: CollectionItem<string | number, DisplayAble> }>; class?: HTMLAttributes["class"]
  variant?: ToggleGroupVariants["variant"]
  size?: ToggleGroupVariants["size"]
  spacing?: number
}>(), {
  spacing: 0,
})

const emits = defineEmits<ToggleGroupRootEmits>()

provide("toggleGroup", props)

const delegatedProps = reactiveOmit(props, "options", "renderLabel", "class", "size", "variant", "spacing")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <ToggleGroupRoot
    data-sv-ui
    v-slot="slotProps"
    data-slot="toggle-group"
    :data-orientation="orientation"
    :data-size="size"
    :data-variant="variant"
    :data-spacing="spacing"
    :style="{
      '--sv-gap': spacing,
    }"
    v-bind="forwarded"
    :class="cn(
      'sv:group/toggle-group sv:flex sv:w-fit sv:items-center sv:gap-[--spacing(var(--sv-gap))] sv:rounded-md',
      'sv:data-[orientation=vertical]:flex-col sv:data-[orientation=vertical]:items-stretch',
      props.class,
    )"
  >
    <slot v-bind="slotProps">
      <ToggleGroupItem v-for="item in options" :key="item.value" :value="item.value" :disabled="item.disabled"><slot name="label" :item="item"><ContentOutlet :content="renderLabel ?? item.label" :scope="{ item }" /></slot></ToggleGroupItem>
    </slot>
  </ToggleGroupRoot>
</template>
