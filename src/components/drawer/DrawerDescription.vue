<script lang="ts" setup>
import type { DrawerDescriptionProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { DrawerDescription } from "reka-ui"

defineOptions({ name: "SDrawerDescription" })

const props = defineProps<DrawerDescriptionProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <DrawerDescription
    data-sv-ui
    data-slot="drawer-description"
    v-bind="delegatedProps"
    :class="cn('sv:text-muted-foreground sv:text-sm', props.class)"
  >
    <slot />
  </DrawerDescription>
</template>
