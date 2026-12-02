<script setup lang="ts">
import type { RadioGroupItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { CircleIcon } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  RadioGroupIndicator,
  RadioGroupItem,
  useForwardProps,
} from "reka-ui"

import { createReusableTemplate } from "@vueuse/core"
import { DisplayContent } from "../../lib/display.js"
import type { DisplayAble } from "../../lib/display-able.js"

defineOptions({ name: "SRadioGroupItem", inheritAttrs: false })
const [DefineControl, Control] = createReusableTemplate()

const props = defineProps<RadioGroupItemProps & { label?: DisplayAble; class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class", "label")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <DefineControl>
    <RadioGroupItem
      data-sv-ui
      data-slot="radio-group-item"
      v-bind="{ ...$attrs, ...forwardedProps }"
      :class="
        cn(
          'sv:border-input sv:text-primary sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive sv:dark:bg-input/30 sv:aspect-square sv:size-4 sv:shrink-0 sv:rounded-full sv:border sv:shadow-xs sv:transition-[color,box-shadow] sv:outline-none sv:focus-visible:ring-3 sv:disabled:cursor-not-allowed sv:disabled:opacity-50',
          'sv:peer',
          props.class,
        )
      "
    >
      <RadioGroupIndicator
        data-sv-ui
        data-slot="radio-group-indicator"
        class="sv:relative sv:flex sv:items-center sv:justify-center"
      >
        <slot name="indicator" :value="value">
          <CircleIcon data-sv-ui class="sv:fill-primary sv:absolute sv:top-1/2 sv:left-1/2 sv:size-2 sv:-translate-x-1/2 sv:-translate-y-1/2" />
        </slot>
      </RadioGroupIndicator>
    </RadioGroupItem>
  </DefineControl>
  <label v-if="label != null || $slots.label || $slots.default" class="sv:flex sv:cursor-pointer sv:items-center sv:gap-2 sv:has-data-disabled:cursor-not-allowed">
    <Control />
    <span class="sv:peer-data-disabled:opacity-50"><slot name="label" :value="value"><slot :value="value"><DisplayContent :value="label" /></slot></slot></span>
  </label>
  <Control v-else />
</template>
