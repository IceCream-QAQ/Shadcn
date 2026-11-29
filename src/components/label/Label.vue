<script setup lang="ts">
import type { LabelProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { Label } from "reka-ui"

defineOptions({ name: "SLabel" })

const props = defineProps<LabelProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <Label
    data-sv-ui
    data-slot="label"
    v-bind="delegatedProps"
    :class="
      cn(
        'sv:flex sv:items-center sv:gap-2 sv:text-sm sv:leading-none sv:font-medium sv:select-none sv:group-data-[disabled=true]:pointer-events-none sv:group-data-[disabled=true]:opacity-50 sv:peer-disabled:cursor-not-allowed sv:peer-disabled:opacity-50',
        props.class,
      )
    "
  >
    <slot />
  </Label>
</template>
