<script setup lang="ts">
import type { CheckboxRootEmits, CheckboxRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Check } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { CheckboxIndicator, CheckboxRoot, useForwardPropsEmits } from "reka-ui"

defineOptions({ name: "SCheckbox" })

const props = defineProps<CheckboxRootProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<CheckboxRootEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <CheckboxRoot
    data-sv-ui
    v-slot="slotProps"
    data-sv-part="checkbox"
    data-slot="checkbox"
    v-bind="forwarded"
    :class="
      cn('sv:peer sv:border-input sv:data-[state=checked]:bg-primary sv:data-[state=checked]:text-primary-foreground sv:data-[state=checked]:border-primary sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive sv:size-4 sv:shrink-0 sv:rounded-[4px] sv:border sv:shadow-xs sv:transition-shadow sv:outline-none sv:focus-visible:ring-3 sv:disabled:cursor-not-allowed sv:disabled:opacity-50',
         props.class)"
  >
    <CheckboxIndicator
      data-sv-ui
      data-slot="checkbox-indicator"
      class="sv:grid sv:place-content-center sv:text-current sv:transition-none"
    >
      <slot v-bind="slotProps">
        <Check data-sv-ui class="sv:size-3.5" />
      </slot>
    </CheckboxIndicator>
  </CheckboxRoot>
</template>
