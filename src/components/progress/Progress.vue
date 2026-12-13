<script setup lang="ts">
import type { ProgressRootProps } from "reka-ui"
import { computed, h, mergeProps, useAttrs, type HTMLAttributes, type VNode } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { slotNodes } from "../../lib/declaration-nodes.js"
import {
  ProgressIndicator,
  ProgressRoot,
  Primitive,
  Slot,
} from "reka-ui"

defineOptions({ name: "SProgress", inheritAttrs: false })
type ProgressScope = { modelValue: number | null | undefined; max: number; percentage: number }

const props = withDefaults(
  defineProps<ProgressRootProps & /* @vue-ignore */ Pick<HTMLAttributes, "aria-label"> & {
    locale?: LocaleValue
    class?: HTMLAttributes["class"]
    showText?: boolean
    status?: "default" | "success" | "warning" | "info" | "destructive" | "exception"
  }>(),
  {
    modelValue: 0,
  },
)

const slots = defineSlots<{ default?(scope: ProgressScope): VNode[]; text?(scope: ProgressScope): VNode[] }>()
const attrs = useAttrs()
const { locale } = useComponentLocale(() => props.locale)
const percent = computed(() => new Intl.NumberFormat(locale.value, { style: "percent", maximumFractionDigits: 0 }))
const valueLabel = (value: number | null | undefined, max: number) => value == null ? undefined : percent.value.format(value / max)
const delegatedProps = reactiveOmit(props, "locale", "as", "asChild", "class", "showText", "status", "getValueLabel")
const maximum = computed(() => typeof props.max === "number" && props.max > 0 ? props.max : 100)
function percentage(value: number | null | undefined) {
  return value === maximum.value ? 100 : (value ?? 0) / maximum.value * 100
}
const color = computed(() => props.status && props.status !== "default" ? `var(--sv-${props.status === "exception" ? "destructive" : props.status})` : undefined)
function track(scope: ProgressScope) {
  const nodes = props.asChild ? slotNodes(slots.default?.(scope)) : []
  if (nodes.length) {
    return h(Slot, { style: { "--sv-progress-fill": scope.percentage + "%",
      backgroundImage: `linear-gradient(to right, ${color.value ?? "var(--sv-primary)"} var(--sv-progress-fill), transparent var(--sv-progress-fill))` } }, () => nodes)
  }
  return h(Primitive, { as: props.as ?? "div" }, () => h(ProgressIndicator, {
    "data-sv-ui": "", "data-slot": "progress-indicator", class: "sv:bg-primary sv:h-full sv:w-full sv:flex-1 sv:transition-all",
    style: { transform: `translateX(${scope.percentage - 100}%)`, backgroundColor: color.value },
  }))
}
const View = () => {
  const labeled = props.showText || !!slots.text
  const progress = h(ProgressRoot, mergeProps({
    asChild: true, getValueLabel: props.getValueLabel ?? valueLabel, "data-sv-ui": "", "data-slot": "progress", "data-sv-class": props.class || undefined, "data-status": props.status,
    class: cn("sv:bg-primary/20 sv:relative sv:block sv:h-2 sv:w-full sv:overflow-hidden sv:rounded-full", props.class),
  }, delegatedProps, attrs), {
    default: ({ modelValue }: Pick<ProgressScope, "modelValue">) => {
      const scope = { modelValue, max: maximum.value, percentage: percentage(modelValue) }
      // Reka delegates its ARIA, attributes and ref to the first slot element. The text is its sibling.
      const bar = track(scope)
      if (!labeled) return [bar]
      return [bar, h("span", { "data-sv-ui": "", "data-slot": "progress-text", class: "sv:shrink-0 sv:text-sm sv:tabular-nums" },
        slots.text?.(scope) ?? valueLabel(modelValue, scope.max) ?? "—")]
    },
  })
  return labeled ? h("div", { "data-sv-ui": "", "data-slot": "progress-with-text", class: "sv:flex sv:min-w-0 sv:items-center sv:gap-2" }, [progress]) : progress
}
</script>

<template>
  <View />
</template>
