<script lang="ts" setup>
import type { StepperRootEmits, StepperRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { StepperRoot, useForwardPropsEmits } from "reka-ui"

import type { CollectionItem } from "../../lib/collection.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import StepperItem from "./StepperItem.vue"
import StepperTrigger from "./StepperTrigger.vue"
import StepperIndicator from "./StepperIndicator.vue"
import StepperTitle from "./StepperTitle.vue"

defineOptions({ name: "SStepper" })

const props = defineProps<StepperRootProps & { items?: readonly CollectionItem<number>[]; renderLabel?: RenderContent<{ item: CollectionItem<number> }>; class?: HTMLAttributes["class"] }>()
const emits = defineEmits<StepperRootEmits>()

const delegatedProps = reactiveOmit(props, "items", "renderLabel", "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <StepperRoot
    data-sv-ui
    v-slot="slotProps"
    :class="cn(
      'sv:flex sv:gap-2',
      props.class,
    )"
    v-bind="forwarded"
  >
    <slot v-bind="slotProps">
      <StepperItem v-for="item in items" :key="item.value" :step="item.value" :disabled="item.disabled">
        <StepperTrigger><StepperIndicator>{{ item.value }}</StepperIndicator><StepperTitle as="span"><slot name="label" :item="item"><ContentOutlet :content="renderLabel ?? item.label" :scope="{ item }" /></slot></StepperTitle></StepperTrigger>
      </StepperItem>
    </slot>
  </StepperRoot>
</template>
