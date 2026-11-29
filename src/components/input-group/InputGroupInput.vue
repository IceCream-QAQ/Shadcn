<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Input } from "../input/index.js"

defineOptions({ name: "SInputGroupInput" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <Input
    data-sv-ui
    data-slot="input-group-control"
    :class="cn(
      'sv:flex-1 sv:rounded-none sv:border-0 sv:bg-transparent sv:shadow-none sv:focus-visible:ring-0 sv:dark:bg-transparent',
      props.class,
    )"
  />
</template>
