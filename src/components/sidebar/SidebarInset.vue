<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SSidebarInset" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <main
    data-sv-ui
    data-slot="sidebar-inset"
    :class="cn(
      'sv:bg-background sv:relative sv:flex sv:w-full sv:flex-1 sv:flex-col',
      'sv:md:peer-data-[variant=inset]:m-2 sv:md:peer-data-[variant=inset]:ml-0 sv:md:peer-data-[variant=inset]:rounded-xl sv:md:peer-data-[variant=inset]:shadow-sm sv:md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2',
      props.class,
    )"
  >
    <slot />
  </main>
</template>
