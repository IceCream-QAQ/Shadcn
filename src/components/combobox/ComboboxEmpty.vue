<script setup lang="ts">
import type { ComboboxEmptyProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ComboboxEmpty } from "reka-ui"

defineOptions({ name: "SComboboxEmpty" })

const props = defineProps<ComboboxEmptyProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ComboboxEmpty
    data-sv-ui
    data-slot="combobox-empty"
    v-bind="delegatedProps"
    :class="cn('sv:py-6 sv:text-center sv:text-sm', props.class)"
  >
    <slot />
  </ComboboxEmpty>
</template>
