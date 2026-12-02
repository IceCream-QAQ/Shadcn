<script setup lang="ts">
import type { RadioGroupRootEmits, RadioGroupRootProps } from "reka-ui"
import { provide, type HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { RadioGroupRoot, useForwardPropsEmits } from "reka-ui"

import type { DisplayAble } from "../../lib/display-able.js"
import type { CollectionItem } from "../../lib/collection.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import RadioGroupItem from "./RadioGroupItem.vue"
import RadioButton from "./RadioButton.vue"
import { choiceGroupClass, choiceGroupKey } from "../toggle-group/segments.js"

defineOptions({ name: "SRadioGroup" })

type Option = CollectionItem<string | number, DisplayAble>
const props = defineProps<RadioGroupRootProps & {
  type?: "radio" | "button"
  options?: readonly Option[]
  renderLabel?: RenderContent<{ item: Option }>
  class?: HTMLAttributes["class"]
}>()
const emits = defineEmits<RadioGroupRootEmits>()

provide(choiceGroupKey, props)
const delegatedProps = reactiveOmit(props, "type", "options", "renderLabel", "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <RadioGroupRoot
    data-sv-ui
    v-slot="slotProps"
    data-slot="radio-group"
    data-spacing="0"
    data-variant="outline"
    :data-orientation="orientation"
    :class="cn(choiceGroupClass, props.class)"
    v-bind="forwarded"
  >
    <slot v-bind="slotProps">
      <component :is="type === 'button' ? RadioButton : RadioGroupItem" v-for="item in options" :key="item.value"
        :value="item.value" :label="item.label" :disabled="item.disabled">
        <template v-if="$slots.label || renderLabel" #label><slot name="label" :item="item"><ContentOutlet :content="renderLabel ?? item.label" :scope="{ item }" /></slot></template>
      </component>
    </slot>
  </RadioGroupRoot>
</template>
