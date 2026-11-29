<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Textarea } from "../textarea/index.js"

defineOptions({ name: "SInputGroupTextarea" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <Textarea
    data-sv-ui
    data-slot="input-group-control"
    :class="cn(
      'sv:flex-1 sv:resize-none sv:rounded-none sv:border-0 sv:bg-transparent sv:py-3 sv:shadow-none sv:focus-visible:ring-0 sv:dark:bg-transparent',
      props.class,
    )"
  />
</template>
