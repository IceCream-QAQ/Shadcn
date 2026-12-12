<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { ContextMenuRootEmits, ContextMenuRootProps } from "reka-ui"
import { ContextMenuRoot, useForwardProps } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import type { ContextMenuContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import type { MenuOption } from "../menu/types.js"
import { createMenuEntries, menuLabel } from "../../lib/menu-entries.js"
import { menuDeclarations } from "../menu/declarations.js"
import ContextMenuGroup from "./ContextMenuGroup.vue"
import ContextMenuLabel from "./ContextMenuLabel.vue"
import ContextMenuSeparator from "./ContextMenuSeparator.vue"
import ContextMenuShortcut from "./ContextMenuShortcut.vue"
import ContextMenuCheckboxItem from "./ContextMenuCheckboxItem.vue"
import ContextMenuRadioGroup from "./ContextMenuRadioGroup.vue"
import ContextMenuRadioItem from "./ContextMenuRadioItem.vue"
import { type RenderContent } from "../../lib/render-content.js"
import { useControllableState } from "../../lib/controllable.js"
import ContextMenuTrigger from "./ContextMenuTrigger.vue"
import ContextMenuContent from "./ContextMenuContent.vue"
import ContextMenuItem from "./ContextMenuItem.vue"
import ContextMenuSub from "./ContextMenuSub.vue"
import ContextMenuSubTrigger from "./ContextMenuSubTrigger.vue"
import ContextMenuSubContent from "./ContextMenuSubContent.vue"

defineOptions({ name: "SContextMenu" })
type Props = ContextMenuRootProps & {
  options?: readonly MenuOption[]
  triggerLabel?: DisplayAble
  contentProps?: ContextMenuContentProps & HTMLAttributes
  renderLabel?: RenderContent<{ option: MenuOption }>
  defaultOpen?: boolean
}
const props = withDefaults(defineProps<Props & { locale?: LocaleValue }>(), { open: undefined })
const { messages } = useComponentLocale(() => props.locale)
const emit = defineEmits<ContextMenuRootEmits & { select: [option: MenuOption, event: Event] }>()
const slots = defineSlots<{ default?(): any; trigger?(): any; "trigger-label"?(): any; label?(scope: { option: MenuOption }): any }>()
const forwarded = useForwardProps(reactiveOmit(props, "locale", "options", "renderLabel", "triggerLabel", "contentProps", "defaultOpen", "open"))
const open = useControllableState(() => props.open, () => props.defaultOpen, value => emit("update:open", value))
const renderEntries = createMenuEntries({
  item: ContextMenuItem, sub: ContextMenuSub, subTrigger: ContextMenuSubTrigger, subContent: ContextMenuSubContent,
  group: ContextMenuGroup, label: ContextMenuLabel, separator: ContextMenuSeparator, shortcut: ContextMenuShortcut,
  checkbox: ContextMenuCheckboxItem, radioGroup: ContextMenuRadioGroup, radio: ContextMenuRadioItem,
}, option => menuLabel(option, slots.label, props.renderLabel), (option, event) => emit("select", option, event))
const Entries = () => renderEntries(slots.default ? menuDeclarations(slots.default()) : props.options ?? [])
</script>

<template>
  <ContextMenuRoot data-sv-ui data-slot="context-menu" v-bind="forwarded" v-model:open="open">
    <ContextMenuTrigger v-if="$slots.trigger" as-child><slot name="trigger" /></ContextMenuTrigger>
    <ContextMenuTrigger v-else><slot name="trigger-label"><DisplayContent :value="triggerLabel ?? messages.menu" /></slot></ContextMenuTrigger>
    <ContextMenuContent v-bind="contentProps"><Entries /></ContextMenuContent>
  </ContextMenuRoot>
</template>
