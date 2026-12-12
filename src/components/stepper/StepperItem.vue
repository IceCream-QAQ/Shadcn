<script setup lang="ts">
import { StepperItem, useForwardProps, type StepperItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import StepperTrigger from "./StepperTrigger.vue"
import StepperIndicator from "./StepperIndicator.vue"
import StepperTitle from "./StepperTitle.vue"
import StepperDescription from "./StepperDescription.vue"
import StepperSeparator from "./StepperSeparator.vue"
import type { StepScope } from "./types.js"

defineOptions({ name: "SStepperItem" })
const props = defineProps<StepperItemProps & {
  locale?: LocaleValue
  class?: HTMLAttributes["class"]
  title?: DisplayAble
  label?: DisplayAble
  description?: DisplayAble
  icon?: DisplayAble
}>()
defineSlots<{ default?(scope: StepScope): any; title?(scope: StepScope): any; label?(scope: StepScope): any; description?(scope: StepScope): any; icon?(scope: StepScope): any }>()
const { formatNumber } = useComponentLocale(() => props.locale)
const forwarded = useForwardProps(reactiveOmit(props, "locale", "class", "title", "label", "description", "icon"))
</script>

<template>
  <StepperItem data-sv-ui data-slot="stepper-item" v-bind="forwarded" v-slot="{ state }"
    :class="cn('sv:group sv:flex sv:min-w-0 sv:items-center sv:gap-2 sv:data-[orientation=vertical]:flex-col sv:data-[disabled]:opacity-60', props.class)">
    <StepperTrigger data-slot="stepper-trigger">
      <StepperIndicator as="span" data-slot="stepper-indicator" aria-hidden="true">
        <slot name="icon" :step="step" :state="state"><DisplayContent v-if="icon != null" :value="icon" /><template v-else>{{ formatNumber(step) }}</template></slot>
      </StepperIndicator>
      <StepperTitle as="span" data-slot="stepper-title">
        <slot name="title" :step="step" :state="state">
          <slot name="label" :step="step" :state="state">
            <slot :step="step" :state="state"><DisplayContent :value="title ?? label ?? formatNumber(step)" /></slot>
          </slot>
        </slot>
      </StepperTitle>
      <StepperDescription v-if="$slots.description || description != null" as="span" data-slot="stepper-description">
        <slot name="description" :step="step" :state="state"><DisplayContent :value="description" /></slot>
      </StepperDescription>
    </StepperTrigger>
    <StepperSeparator data-slot="stepper-separator" class="sv:h-px sv:w-6 sv:shrink-0 sv:group-data-[last]:hidden sv:data-[orientation=vertical]:h-4 sv:data-[orientation=vertical]:w-px" />
  </StepperItem>
</template>
