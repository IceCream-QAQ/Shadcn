<script setup lang="ts">
import type { SplitterResizeHandleEmits, SplitterResizeHandleProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { GripVertical } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { SplitterResizeHandle, useForwardPropsEmits } from "reka-ui"

defineOptions({ name: "SResizableHandle" })

const props = defineProps<SplitterResizeHandleProps & { class?: HTMLAttributes["class"], withHandle?: boolean }>()
const emits = defineEmits<SplitterResizeHandleEmits>()

const delegatedProps = reactiveOmit(props, "class", "withHandle")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <SplitterResizeHandle
    data-sv-ui
    data-slot="resizable-handle"
    v-bind="forwarded"
    :class="cn('sv:bg-border sv:focus-visible:ring-ring sv:relative sv:flex sv:w-px sv:items-center sv:justify-center sv:after:absolute sv:after:inset-y-0 sv:after:left-1/2 sv:after:w-1 sv:after:-translate-x-1/2 sv:focus-visible:ring-1 sv:focus-visible:ring-offset-1 sv:focus-visible:outline-hidden sv:data-[orientation=vertical]:h-px sv:data-[orientation=vertical]:w-full sv:data-[orientation=vertical]:after:left-0 sv:data-[orientation=vertical]:after:h-1 sv:data-[orientation=vertical]:after:w-full sv:data-[orientation=vertical]:after:-translate-y-1/2 sv:data-[orientation=vertical]:after:translate-x-0 sv:[&[data-orientation=vertical]>div]:rotate-90', props.class)"
  >
    <template v-if="props.withHandle">
      <div data-sv-ui class="sv:bg-border sv:z-10 sv:flex sv:h-4 sv:w-3 sv:items-center sv:justify-center sv:rounded-xs sv:border">
        <slot>
          <GripVertical data-sv-ui class="sv:size-2.5" />
        </slot>
      </div>
    </template>
  </SplitterResizeHandle>
</template>
