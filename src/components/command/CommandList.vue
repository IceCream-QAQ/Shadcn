<script setup lang="ts">
import type { ListboxContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ListboxContent, useForwardProps } from "reka-ui"

defineOptions({ name: "SCommandList" })

const props = defineProps<ListboxContentProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <ListboxContent
    data-sv-ui
    data-slot="command-list"
    v-bind="forwarded"
    :class="cn('sv:max-h-[300px] sv:scroll-py-1 sv:overflow-x-hidden sv:overflow-y-auto', props.class)"
  >
    <div role="presentation">
      <slot />
    </div>
  </ListboxContent>
</template>
