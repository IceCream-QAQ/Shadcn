<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { DisplayContent } from "../../lib/display.js"
import type { DisplayAble } from "../../lib/display-able.js"
import Spinner from "./Spinner.vue"

defineOptions({ name: "SLoadingMask" })
const props = withDefaults(defineProps<{ locale?: LocaleValue; loading?: boolean; text?: DisplayAble; class?: HTMLAttributes["class"] }>(), { loading: true })
const { messages } = useComponentLocale(() => props.locale)
defineSlots<{ default?(): any; text?(): any }>()
</script>

<template>
  <div v-if="$slots.default || loading" data-sv-ui data-slot="loading-mask" :aria-busy="loading"
    :class="cn($slots.default ? 'sv:relative sv:min-w-0' : 'sv:absolute sv:inset-0 sv:z-10', props.class)">
    <div v-if="$slots.default" data-sv-ui data-slot="loading-content" :inert="loading"><slot /></div>
    <div v-if="loading" data-sv-ui data-slot="loading-overlay" role="status"
      class="sv:absolute sv:inset-0 sv:z-10 sv:flex sv:items-center sv:justify-center sv:gap-2 sv:rounded-[inherit] sv:bg-background/80 sv:text-foreground">
      <Spinner aria-hidden="true" class="sv:motion-reduce:animate-none" />
      <span v-if="text != null || $slots.text"><slot name="text"><DisplayContent :value="text" /></slot></span>
      <span v-else class="sv:sr-only">{{ messages.loading }}</span>
    </div>
  </div>
</template>
