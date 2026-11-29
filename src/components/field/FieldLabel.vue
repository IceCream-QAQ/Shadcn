<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Label } from "../label/index.js"

defineOptions({ name: "SFieldLabel" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <Label
    data-sv-ui
    data-slot="field-label"
    :class="cn(
      'sv:group/field-label sv:peer/field-label sv:flex sv:w-fit sv:gap-2 sv:leading-snug sv:group-data-[disabled=true]/field:opacity-50',
      'sv:has-[>[data-slot=field]]:w-full sv:has-[>[data-slot=field]]:flex-col sv:has-[>[data-slot=field]]:rounded-md sv:has-[>[data-slot=field]]:border sv:[&>*]:data-[slot=field]:p-4',
      'sv:has-data-[state=checked]:bg-primary/5 sv:has-data-[state=checked]:border-primary sv:dark:has-data-[state=checked]:bg-primary/10',
      props.class,
    )"
  >
    <slot />
  </Label>
</template>
