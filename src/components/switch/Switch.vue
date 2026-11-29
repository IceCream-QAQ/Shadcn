<script setup lang="ts">
import type { SwitchRootEmits, SwitchRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  SwitchRoot,
  SwitchThumb,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({ name: "SSwitch" })

const props = defineProps<SwitchRootProps & { class?: HTMLAttributes["class"] }>()

const emits = defineEmits<SwitchRootEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <SwitchRoot
    data-sv-ui
    v-slot="slotProps"
    data-sv-part="switch"
    data-slot="switch"
    v-bind="forwarded"
    :class="cn(
      'sv:peer sv:data-[state=checked]:bg-primary sv:data-[state=unchecked]:bg-input sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:dark:data-[state=unchecked]:bg-input/80 sv:inline-flex sv:h-[1.15rem] sv:w-8 sv:shrink-0 sv:items-center sv:rounded-full sv:border sv:border-transparent sv:shadow-xs sv:transition-all sv:outline-none sv:focus-visible:ring-3 sv:disabled:cursor-not-allowed sv:disabled:opacity-50',
      props.class,
    )"
  >
    <SwitchThumb
      data-sv-ui
      data-slot="switch-thumb"
      :class="cn('sv:bg-background sv:dark:data-[state=unchecked]:bg-foreground sv:dark:data-[state=checked]:bg-primary-foreground sv:pointer-events-none sv:block sv:size-4 sv:rounded-full sv:ring-0 sv:transition-transform sv:data-[state=checked]:translate-x-[calc(100%-2px)] sv:data-[state=unchecked]:translate-x-0')"
    >
      <slot name="thumb" v-bind="slotProps" />
    </SwitchThumb>
  </SwitchRoot>
</template>
