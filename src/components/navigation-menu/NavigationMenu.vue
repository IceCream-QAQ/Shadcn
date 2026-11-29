<script setup lang="ts">
import type { NavigationMenuRootEmits, NavigationMenuRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { h, useSlots, type VNodeChild } from "vue"
import { ContentOutlet, renderContent, type RenderContent } from "../../lib/render-content.js"
import type { MenuOption } from "../menu/types.js"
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
  options?: readonly MenuOption[]
  renderLabel?: RenderContent<{ option: MenuOption }>
}>(), {
  viewport: true,
})
const emits = defineEmits<NavigationMenuRootEmits & { select: [option: MenuOption, event: Event] }>()

const delegatedProps = reactiveOmit(props, "class", "viewport", "options", "renderLabel")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
const slots = useSlots()
function label(option: MenuOption) {
  return slots.label?.({ option }) ?? renderContent(option.renderLabel ?? props.renderLabel ?? option.label, { option })
}
function Link({ option }: { option: MenuOption }) {
  if (option.disabled) return h("span", { "aria-disabled": true }, [label(option)])
  return h(NavigationMenuLink, {
    as: option.href ? "a" : "button", href: option.href, type: option.href ? undefined : "button",
    onSelect(event: Event) { option.onSelect?.(option, event); emits("select", option, event) },
  }, () => label(option))
}
function Links({ options }: { options: readonly MenuOption[] }): VNodeChild {
  return h("ul", options.map(option => h("li", { key: option.key }, option.children?.length
    ? [label(option), option.disabled ? null : h(Links, { options: option.children })]
    : [h(Link, { option })])))
}
</script>

<template>
  <NavigationMenuRoot
    data-sv-ui
    v-slot="slotProps"
    data-slot="navigation-menu"
    :data-viewport="viewport"
    v-bind="forwarded"
    :class="cn('sv:group/navigation-menu sv:relative sv:flex sv:max-w-max sv:flex-1 sv:items-center sv:justify-center', props.class)"
  >
    <slot v-bind="slotProps">
      <NavigationMenuList><NavigationMenuItem v-for="option in options" :key="option.key" :value="String(option.key)">
        <template v-if="option.children?.length">
          <NavigationMenuTrigger :disabled="option.disabled"><slot name="label" :option="option"><ContentOutlet :content="option.renderLabel ?? renderLabel ?? option.label" :scope="{ option }" /></slot></NavigationMenuTrigger>
          <NavigationMenuContent><Links :options="option.children" /></NavigationMenuContent>
        </template>
        <Link v-else :option="option" />
      </NavigationMenuItem></NavigationMenuList>
    </slot>
    <NavigationMenuViewport v-if="viewport" />
  </NavigationMenuRoot>
</template>
