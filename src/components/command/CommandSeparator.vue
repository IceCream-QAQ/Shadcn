<script setup lang="ts">
import type { SeparatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { Separator } from "reka-ui"

defineOptions({ name: "SCommandSeparator" })

const props = defineProps<SeparatorProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <Separator
    data-sv-ui
    data-slot="command-separator"
    v-bind="delegatedProps"
    :class="cn('sv:bg-border sv:-mx-1 sv:h-px', props.class)"
  >
    <slot />
  </Separator>
</template>
