<script setup lang="ts">
import type { SeparatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { Separator } from "reka-ui"

defineOptions({ name: "SSeparator" })

const props = withDefaults(defineProps<
  SeparatorProps & { class?: HTMLAttributes["class"] }
>(), {
  orientation: "horizontal",
  decorative: true,
})

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <Separator
    data-sv-ui
    data-slot="separator"
    v-bind="delegatedProps"
    :class="
      cn(
        'sv:bg-border sv:shrink-0 sv:data-[orientation=horizontal]:h-px sv:data-[orientation=horizontal]:w-full sv:data-[orientation=vertical]:h-full sv:data-[orientation=vertical]:w-px',
        props.class,
      )
    "
  />
</template>
