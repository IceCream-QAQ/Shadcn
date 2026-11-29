<script setup lang="ts">
import type { SeparatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Separator } from "../separator/index.js"

defineOptions({ name: "SItemSeparator" })

const props = defineProps<
  SeparatorProps & { class?: HTMLAttributes["class"] }
>()
</script>

<template>
  <Separator
    data-sv-ui
    data-slot="item-separator"
    orientation="horizontal"
    :class="cn('sv:my-0', props.class)"
  />
</template>
