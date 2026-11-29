<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SFieldGroup" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="field-group"
    :class="cn(
      'sv:group/field-group sv:@container/sv-field-group sv:flex sv:w-full sv:flex-col sv:gap-7 sv:data-[slot=checkbox-group]:gap-3 sv:[&>[data-slot=field-group]]:gap-4',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
