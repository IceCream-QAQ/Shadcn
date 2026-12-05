<script setup lang="ts">
import type { MenubarContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  MenubarContent,
  MenubarPortal,
  useForwardProps,
} from "reka-ui"

defineOptions({
  name: "SMenubarContent",
  inheritAttrs: false,
})

const props = withDefaults(
  defineProps<MenubarContentProps & { class?: HTMLAttributes["class"] }>(),
  {
    align: "start",
    alignOffset: -4,
    sideOffset: 8,
  },
)

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <MenubarPortal>
    <MenubarContent
      data-sv-ui
      data-slot="menubar-content"
      v-bind="{ ...$attrs, ...forwardedProps }"
      :class="
        cn(
          'sv:bg-popover sv:text-popover-foreground sv:data-[state=open]:animate-in sv:data-[state=closed]:fade-out-0 sv:data-[state=open]:fade-in-0 sv:data-[state=closed]:zoom-out-95 sv:data-[state=open]:zoom-in-95 sv:data-[side=bottom]:slide-in-from-top-2 sv:data-[side=left]:slide-in-from-right-2 sv:data-[side=right]:slide-in-from-left-2 sv:data-[side=top]:slide-in-from-bottom-2 sv:z-50 sv:min-w-[12rem] sv:origin-(--reka-menubar-content-transform-origin) sv:overflow-hidden sv:rounded-md sv:border-[length:var(--sv-popup-border-width,1px)] sv:p-1 sv:shadow-md',
          props.class,
        )
      "
    >
      <slot />
    </MenubarContent>
  </MenubarPortal>
</template>
