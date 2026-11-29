<script setup lang="ts">
import type { ContextMenuRootEmits, ContextMenuRootProps } from "reka-ui"
import { ContextMenuRoot, useForwardProps } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import type { MenuOption } from "../menu/types.js"
import { menuEntries } from "../../lib/menu-entries.js"
import { renderContent, type RenderContent } from "../../lib/render-content.js"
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
  triggerLabel?: string
  renderLabel?: RenderContent<{ option: MenuOption }>
  defaultOpen?: boolean
}
const props = withDefaults(defineProps<Props>(), { open: undefined })
const emit = defineEmits<ContextMenuRootEmits & { select: [option: MenuOption, event: Event] }>()
const slots = defineSlots<{ default?(scope: {}): any; trigger?(): any; label?(scope: { option: MenuOption }): any }>()
const forwarded = useForwardProps(reactiveOmit(props, "options", "renderLabel", "triggerLabel", "defaultOpen", "open"))
const open = useControllableState(() => props.open, () => props.defaultOpen, value => emit("update:open", value))
const Entries = () => menuEntries(props.options ?? [], {
  item: ContextMenuItem, sub: ContextMenuSub, subTrigger: ContextMenuSubTrigger, subContent: ContextMenuSubContent,
}, option => slots.label?.({ option }) ?? renderContent(option.renderLabel ?? props.renderLabel ?? option.label, { option }),
(option, event) => emit("select", option, event))
</script>

<template>
  <ContextMenuRoot data-sv-ui data-slot="context-menu" v-bind="forwarded" v-model:open="open">
    <slot v-bind="{}">
      <ContextMenuTrigger v-if="$slots.trigger" as-child><slot name="trigger" /></ContextMenuTrigger>
      <ContextMenuTrigger v-else>{{ triggerLabel ?? "Menu" }}</ContextMenuTrigger>
      <ContextMenuContent><Entries /></ContextMenuContent>
    </slot>
  </ContextMenuRoot>
</template>
