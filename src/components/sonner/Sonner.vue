<script lang="ts" setup>
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { ToasterProps } from "vue-sonner"
import { CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon, XIcon } from "@lucide/vue"
import { cn } from "../../lib/cn.js"
import { Toaster as Sonner } from "vue-sonner"
import { reactiveOmit } from "@vueuse/core"
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue"

defineOptions({ name: "SToaster" })

const props = defineProps<ToasterProps & { locale?: LocaleValue }>()
const { messages } = useComponentLocale(() => props.locale)
const forwarded = reactiveOmit(props, "locale", "containerAriaLabel", "toastOptions")
const toaster = useTemplateRef<InstanceType<typeof Sonner>>("toaster")
const inheritedTheme = ref<"light" | "dark">("light")
let themeObserver: MutationObserver | undefined
onMounted(() => {
  // Vue may expose a fragment's text anchor as $el in a production build.
  const anchor: Node | undefined = toaster.value?.$el
  const element = anchor instanceof Element ? anchor : anchor?.parentElement
  if (!element) return
  const sync = () => { inheritedTheme.value = element.closest(".sv-dark") ? "dark" : "light" }
  sync()
  themeObserver = new MutationObserver(sync)
  for (let scope: Element | null = element; scope; scope = scope.parentElement) {
    themeObserver.observe(scope, { attributes: true, attributeFilter: ["class"] })
  }
})
onBeforeUnmount(() => themeObserver?.disconnect())
</script>

<template>
  <Sonner
    ref="toaster"
    data-sv-ui
    :class="cn('sv-toaster sv:group', props.class)"
    :style="{
      ...(props.theme ? {} : {
        '--normal-bg': 'var(--sv-popover)',
        '--normal-text': 'var(--sv-popover-foreground)',
        '--normal-border': 'var(--sv-border)',
      }),
      '--border-radius': 'var(--sv-radius)',
    }"
    v-bind="forwarded" :container-aria-label="containerAriaLabel ?? messages.notifications"
    :toast-options="{ ...toastOptions, closeButtonAriaLabel: toastOptions?.closeButtonAriaLabel ?? messages.closeNotification }"
    :theme="props.theme ?? inheritedTheme"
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
