<script lang="ts" setup>
import type { DrawerContentEmits, DrawerContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  DrawerContent,
  DrawerHandle,
  DrawerPortal,
  useForwardPropsEmits,
} from "reka-ui"
import DrawerOverlay from "./DrawerOverlay.vue"

defineOptions({
  name: "SDrawerContent",
  inheritAttrs: false,
})

const props = defineProps<DrawerContentProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<DrawerContentEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DrawerPortal>
    <DrawerOverlay />
    <DrawerContent
      data-sv-ui
      data-slot="drawer-content"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(
        'sv:group/drawer-content sv:bg-background sv:fixed sv:z-50 sv:flex sv:h-auto sv:flex-col',
        'sv:will-change-transform sv:transform-[translate3d(var(--drawer-swipe-movement-x,0px),var(--drawer-swipe-movement-y,0px),0)]',
        'sv:data-[swipe-direction=up]:translate-y-[var(--drawer-snap-point-offset,0px)] sv:data-[swipe-direction=down]:translate-y-[var(--drawer-snap-point-offset,0px)] sv:data-[swipe-direction=left]:translate-x-[var(--drawer-snap-point-offset,0px)] sv:data-[swipe-direction=right]:translate-x-[var(--drawer-snap-point-offset,0px)]',
        'sv:transition-transform sv:duration-500 sv:ease-[cubic-bezier(0.32,0.72,0,1)] sv:data-swiping:duration-0 sv:data-swiping:select-none',
        'sv:data-[state=open]:animate-in sv:data-[state=closed]:animate-out',
        'sv:data-[swipe-direction=up]:inset-x-0 sv:data-[swipe-direction=up]:top-0 sv:data-[swipe-direction=up]:mb-24 sv:data-[swipe-direction=up]:max-h-[80vh] sv:data-[swipe-direction=up]:rounded-b-lg sv:data-[swipe-direction=up]:data-[state=open]:slide-in-from-top sv:data-[swipe-direction=up]:data-[state=closed]:slide-out-to-top',
        'sv:data-[swipe-direction=down]:inset-x-0 sv:data-[swipe-direction=down]:bottom-0 sv:data-[swipe-direction=down]:mt-24 sv:data-[swipe-direction=down]:max-h-[80vh] sv:data-[swipe-direction=down]:rounded-t-lg sv:data-[swipe-direction=down]:data-[state=open]:slide-in-from-bottom sv:data-[swipe-direction=down]:data-[state=closed]:slide-out-to-bottom',
        'sv:data-[swipe-direction=right]:inset-y-0 sv:data-[swipe-direction=right]:right-0 sv:data-[swipe-direction=right]:w-3/4 sv:data-[swipe-direction=right]:sm:max-w-sm sv:data-[swipe-direction=right]:data-[state=open]:slide-in-from-right sv:data-[swipe-direction=right]:data-[state=closed]:slide-out-to-right',
        'sv:data-[swipe-direction=left]:inset-y-0 sv:data-[swipe-direction=left]:left-0 sv:data-[swipe-direction=left]:w-3/4 sv:data-[swipe-direction=left]:sm:max-w-sm sv:data-[swipe-direction=left]:data-[state=open]:slide-in-from-left sv:data-[swipe-direction=left]:data-[state=closed]:slide-out-to-left',
        props.class,
      )"
    >
      <DrawerHandle data-sv-ui class="sv:bg-muted sv:mx-auto sv:mt-4 sv:hidden sv:h-2 sv:w-[100px] sv:shrink-0 sv:rounded-full sv:group-data-[swipe-direction=down]/drawer-content:block" />
      <slot />
    </DrawerContent>
  </DrawerPortal>
</template>
