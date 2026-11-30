<script setup lang="ts">
import type { MenubarRootEmits, MenubarRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { h, type VNode } from "vue"
import type { MenuOption } from "../menu/types.js"
import { type RenderContent } from "../../lib/render-content.js"
import { createMenuEntries, menuLabel } from "../../lib/menu-entries.js"
import { menuDeclarations } from "../menu/declarations.js"
import MenubarGroup from "./MenubarGroup.vue"
import MenubarLabel from "./MenubarLabel.vue"
import MenubarSeparator from "./MenubarSeparator.vue"
import MenubarShortcut from "./MenubarShortcut.vue"
import MenubarCheckboxItem from "./MenubarCheckboxItem.vue"
import MenubarRadioGroup from "./MenubarRadioGroup.vue"
import MenubarRadioItem from "./MenubarRadioItem.vue"
import MenubarMenu from "./MenubarMenu.vue"
import MenubarTrigger from "./MenubarTrigger.vue"
import MenubarContent from "./MenubarContent.vue"
import MenubarItem from "./MenubarItem.vue"
import MenubarSub from "./MenubarSub.vue"
import MenubarSubTrigger from "./MenubarSubTrigger.vue"
import MenubarSubContent from "./MenubarSubContent.vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  MenubarRoot,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({ name: "SMenubar" })

const props = defineProps<MenubarRootProps & { class?: HTMLAttributes["class"]; options?: readonly MenuOption[]; renderLabel?: RenderContent<{ option: MenuOption }> }>()
const emits = defineEmits<MenubarRootEmits & { select: [option: MenuOption, event: Event] }>()

const delegatedProps = reactiveOmit(props, "class", "options", "renderLabel")
const slots = defineSlots<{
  default?(scope: { modelValue?: MenubarRootProps["modelValue"] }): VNode[]
  label?(scope: { option: MenuOption }): VNode[]
}>()
const renderEntries = createMenuEntries({
  item: MenubarItem, sub: MenubarSub, subTrigger: MenubarSubTrigger, subContent: MenubarSubContent,
  group: MenubarGroup, label: MenubarLabel, separator: MenubarSeparator, shortcut: MenubarShortcut,
  checkbox: MenubarCheckboxItem, radioGroup: MenubarRadioGroup, radio: MenubarRadioItem,
}, option => menuLabel(option, slots.label, props.renderLabel), (option, event) => emits("select", option, event))
const Menus = ({ scope }: { scope: { modelValue?: MenubarRootProps["modelValue"] } }) => {
  const menus = slots.default ? menuDeclarations(slots.default(scope)) : props.options ?? []
  return menus.map(option => h(MenubarMenu, { key: option.key, value: String(option.key) }, () => [
    h(MenubarTrigger, { disabled: option.disabled }, () => menuLabel(option, slots.label, props.renderLabel)),
    h(MenubarContent, null, () => renderEntries(option.children ?? [option], [option.key])),
  ]))
}

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <MenubarRoot v-slot="state"
    data-sv-ui
    data-slot="menubar"
    v-bind="forwarded"
    :class="
      cn(
        'sv:bg-background sv:flex sv:h-9 sv:items-center sv:gap-1 sv:rounded-md sv:border sv:p-1 sv:shadow-xs',
        props.class,
      )
    "
  >
    <Menus :scope="state" />
  </MenubarRoot>
</template>
