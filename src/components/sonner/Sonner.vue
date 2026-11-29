<script lang="ts" setup>
import type { ToasterProps } from "vue-sonner"
import { CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon, XIcon } from "@lucide/vue"
import { cn } from "../../lib/cn.js"
import { Toaster as Sonner } from "vue-sonner"

defineOptions({ name: "SToaster" })

const props = defineProps<ToasterProps>()
</script>

<template>
  <Sonner
    data-sv-ui
    :class="cn('sv-toaster sv:group', props.class)"
    :style="{
      '--normal-bg': 'var(--sv-popover)',
      '--normal-text': 'var(--sv-popover-foreground)',
      '--normal-border': 'var(--sv-border)',
      '--border-radius': 'var(--sv-radius)',
    }"
    v-bind="props"
  >
    <template #success-icon>
      <slot name="success-icon">
        <CircleCheckIcon data-sv-ui class="sv:size-4" />
      </slot>
    </template>
    <template #info-icon>
      <slot name="info-icon">
        <InfoIcon data-sv-ui class="sv:size-4" />
      </slot>
    </template>
    <template #warning-icon>
      <slot name="warning-icon">
        <TriangleAlertIcon data-sv-ui class="sv:size-4" />
      </slot>
    </template>
    <template #error-icon>
      <slot name="error-icon">
        <OctagonXIcon data-sv-ui class="sv:size-4" />
      </slot>
    </template>
    <template #loading-icon>
      <slot name="loading-icon">
        <div>
          <Loader2Icon data-sv-ui class="sv:size-4 sv:animate-spin" />
        </div>
      </slot>
    </template>
    <template #close-icon>
      <slot name="close-icon">
        <XIcon data-sv-ui class="sv:size-4" />
      </slot>
    </template>
  </Sonner>
</template>
