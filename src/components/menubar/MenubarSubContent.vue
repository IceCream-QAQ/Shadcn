<script setup lang="ts">
import type { MenubarSubContentEmits, MenubarSubContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  MenubarPortal,
  MenubarSubContent,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({
  name: "SMenubarSubContent",
  inheritAttrs: false,
})

const props = defineProps<MenubarSubContentProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<MenubarSubContentEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <MenubarPortal>
    <MenubarSubContent
      data-sv-ui
      data-slot="menubar-sub-content"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="
        cn(
          'sv:bg-popover sv:text-popover-foreground sv:data-[state=open]:animate-in sv:data-[state=closed]:animate-out sv:data-[state=closed]:fade-out-0 sv:data-[state=open]:fade-in-0 sv:data-[state=closed]:zoom-out-95 sv:data-[state=open]:zoom-in-95 sv:data-[side=bottom]:slide-in-from-top-2 sv:data-[side=left]:slide-in-from-right-2 sv:data-[side=right]:slide-in-from-left-2 sv:data-[side=top]:slide-in-from-bottom-2 sv:z-50 sv:min-w-[8rem] sv:origin-(--reka-menubar-content-transform-origin) sv:overflow-hidden sv:rounded-md sv:border sv:p-1 sv:shadow-lg',
          props.class,
        )
      "
    >
      <slot />
    </MenubarSubContent>
  </MenubarPortal>
</template>
