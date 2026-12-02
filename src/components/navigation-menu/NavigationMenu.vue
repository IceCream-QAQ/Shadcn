<script setup lang="ts">
import type { NavigationMenuRootEmits, NavigationMenuRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { h, type VNode, type VNodeChild } from "vue"
import { renderContent, type RenderContent } from "../../lib/render-content.js"
import type { MenuOption } from "../menu/types.js"
import { menuLabel } from "../../lib/menu-entries.js"
import { menuDeclarations } from "../menu/declarations.js"
import { navigationMenuTriggerStyle } from "./index.js"
import NavigationMenuIndicator from "./NavigationMenuIndicator.vue"
import NavigationMenuList from "./NavigationMenuList.vue"
import NavigationMenuItem from "./NavigationMenuItem.vue"
import NavigationMenuTrigger from "./NavigationMenuTrigger.vue"
import NavigationMenuContent from "./NavigationMenuContent.vue"
import NavigationMenuLink from "./NavigationMenuLink.vue"
import {
  NavigationMenuRoot,
  useForwardPropsEmits,
} from "reka-ui"
import NavigationMenuViewport from "./NavigationMenuViewport.vue"

defineOptions({ name: "SNavigationMenu" })

const props = withDefaults(defineProps<NavigationMenuRootProps & {
  class?: HTMLAttributes["class"]
  viewport?: boolean
  indicator?: boolean
  options?: readonly MenuOption[]
  renderLabel?: RenderContent<{ option: MenuOption }>
}>(), {
  viewport: true,
})
const emits = defineEmits<NavigationMenuRootEmits & { select: [option: MenuOption, event: Event] }>()

const delegatedProps = reactiveOmit(props, "class", "viewport", "indicator", "options", "renderLabel")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
const slots = defineSlots<{
  default?(scope: { modelValue?: NavigationMenuRootProps["modelValue"] }): VNode[]
  label?(scope: { option: MenuOption }): VNode[]
  content?(scope: { option: MenuOption }): VNode[]
}>()
function label(option: MenuOption) {
  return menuLabel(option, slots.label, props.renderLabel)
}
function Link({ option, top }: { option: MenuOption; top?: boolean }) {
  if (option.disabled) return h("span", { "aria-disabled": true }, [label(option)])
  return h(NavigationMenuLink, {
    active: option.active,
    class: top ? navigationMenuTriggerStyle() : undefined,
    as: option.href ? "a" : "button", href: option.href, type: option.href ? undefined : "button",
    onSelect(event: Event) { option.onSelect?.(option, event); emits("select", option, event) },
  }, () => label(option))
}
function Links({ options }: { options: readonly MenuOption[] }): VNodeChild {
  return h("ul", { class: "sv:w-max sv:max-w-[min(20rem,calc(100vw-3rem))] sv:break-words" }, options.map(option => h("li", { key: option.key }, option.children?.length
    ? [label(option), option.disabled ? null : h(Links, { options: option.children })]
    : [h(Link, { option })])))
}
const Items = ({ scope }: { scope: { modelValue?: NavigationMenuRootProps["modelValue"] } }) => {
  const options = slots.default ? menuDeclarations(slots.default(scope)) : props.options ?? []
  return options.map(option => h(NavigationMenuItem, { key: option.key, value: String(option.key) }, () =>
    option.children || option.content != null ? [
      h(NavigationMenuTrigger, { disabled: option.disabled }, () => label(option)),
      props.indicator && scope.modelValue === String(option.key) ? h(NavigationMenuIndicator, { orientation: props.orientation }) : null,
      h(NavigationMenuContent, null, () => slots.content?.({ option }) ?? (option.content != null
        ? renderContent(option.content, { option }) : h(Links, { options: option.children ?? [] }))),
    ] : h(Link, { option, top: true })))
}
</script>

<template>
  <NavigationMenuRoot v-slot="state"
    data-sv-ui
    data-slot="navigation-menu"
    :data-viewport="viewport"
    v-bind="forwarded"
    :class="cn('sv:group/navigation-menu sv:relative sv:flex sv:max-w-max sv:flex-1 sv:items-center sv:justify-center', props.class)"
  >
    <NavigationMenuList><Items :scope="state" /></NavigationMenuList>
    <NavigationMenuViewport v-if="viewport" />
  </NavigationMenuRoot>
</template>
