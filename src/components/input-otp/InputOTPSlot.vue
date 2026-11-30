<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { useForwardProps } from "reka-ui"
import { computed } from "vue"
import { useVueOTPContext } from "vue-input-otp"

defineOptions({ name: "SInputOtpSlot" })

const props = defineProps<{ index: number, class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)

const context = useVueOTPContext()

const slot = computed(() => context?.value.slots[props.index])
</script>

<template>
  <div
    data-sv-ui
    v-bind="forwarded"
    data-slot="input-otp-slot"
    :data-active="slot?.isActive"
    :class="cn('sv:data-[active=true]:border-ring sv:data-[active=true]:ring-ring/50 sv:data-[active=true]:aria-invalid:ring-destructive/20 sv:dark:data-[active=true]:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive sv:data-[active=true]:aria-invalid:border-destructive sv:dark:bg-input/30 sv:border-input sv:relative sv:flex sv:h-9 sv:w-9 sv:items-center sv:justify-center sv:border-y sv:border-r sv:text-sm sv:shadow-xs sv:transition-all sv:outline-none sv:first:rounded-l-md sv:first:border-l sv:last:rounded-r-md sv:data-[active=true]:z-10 sv:data-[active=true]:ring-3', props.class)"
  >
    <slot :index="index" :char="slot?.char ?? null">{{ slot?.char }}</slot>
    <div data-sv-ui v-if="slot?.hasFakeCaret" class="sv:pointer-events-none sv:absolute sv:inset-0 sv:flex sv:items-center sv:justify-center">
      <div data-sv-ui class="sv:animate-caret-blink sv:bg-foreground sv:h-4 sv:w-px sv:duration-1000" />
    </div>
  </div>
</template>
