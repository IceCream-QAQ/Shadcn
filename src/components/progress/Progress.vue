<script setup lang="ts">
import type { ProgressRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  ProgressIndicator,
  ProgressRoot,
} from "reka-ui"

defineOptions({ name: "SProgress" })

const props = withDefaults(
  defineProps<ProgressRootProps & { class?: HTMLAttributes["class"] }>(),
  {
    modelValue: 0,
  },
)

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ProgressRoot
    data-sv-ui
    data-slot="progress"
    v-bind="delegatedProps"
    :class="
      cn(
        'sv:bg-primary/20 sv:relative sv:h-2 sv:w-full sv:overflow-hidden sv:rounded-full',
        props.class,
      )
    "
  >
    <ProgressIndicator
      data-sv-ui
      data-slot="progress-indicator"
      class="sv:bg-primary sv:h-full sv:w-full sv:flex-1 sv:transition-all"
      :style="`transform: translateX(-${100 - (props.modelValue ?? 0)}%);`"
    />
  </ProgressRoot>
</template>
