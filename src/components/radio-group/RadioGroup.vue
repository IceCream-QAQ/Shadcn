<script setup lang="ts">
import type { RadioGroupRootEmits, RadioGroupRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { RadioGroupRoot, useForwardPropsEmits } from "reka-ui"

import type { CollectionItem } from "../../lib/collection.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import RadioGroupItem from "./RadioGroupItem.vue"

defineOptions({ name: "SRadioGroup" })

const props = defineProps<RadioGroupRootProps & { options?: readonly CollectionItem<string | number>[]; renderLabel?: RenderContent<{ item: CollectionItem<string | number> }>; class?: HTMLAttributes["class"] }>()
const emits = defineEmits<RadioGroupRootEmits>()

const delegatedProps = reactiveOmit(props, "options", "renderLabel", "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <RadioGroupRoot
    data-sv-ui
    v-slot="slotProps"
    data-slot="radio-group"
    :class="cn('sv:grid sv:gap-3', props.class)"
    v-bind="forwarded"
  >
    <slot v-bind="slotProps">
      <label v-for="item in options" :key="item.value" class="sv:flex sv:items-center sv:gap-2">
        <RadioGroupItem :value="item.value" :disabled="item.disabled" />
        <span><slot name="label" :item="item"><ContentOutlet :content="renderLabel ?? item.label" :scope="{ item }" /></slot></span>
      </label>
    </slot>
  </RadioGroupRoot>
</template>
