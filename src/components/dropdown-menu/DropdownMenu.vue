<script setup lang="ts">
import type { DropdownMenuRootEmits, DropdownMenuRootProps } from "reka-ui"
import { DropdownMenuRoot, useForwardProps } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import type { MenuOption } from "../menu/types.js"
import { menuEntries } from "../../lib/menu-entries.js"
import { renderContent, type RenderContent } from "../../lib/render-content.js"
import DropdownMenuTrigger from "./DropdownMenuTrigger.vue"
import DropdownMenuContent from "./DropdownMenuContent.vue"
import DropdownMenuItem from "./DropdownMenuItem.vue"
import DropdownMenuSub from "./DropdownMenuSub.vue"
import DropdownMenuSubTrigger from "./DropdownMenuSubTrigger.vue"
import DropdownMenuSubContent from "./DropdownMenuSubContent.vue"

defineOptions({ name: "SDropdownMenu" })
type Props = DropdownMenuRootProps & {
  options?: readonly MenuOption[]
  triggerLabel?: string
  renderLabel?: RenderContent<{ option: MenuOption }>
}
const props = defineProps<Props>()
const emit = defineEmits<DropdownMenuRootEmits & { select: [option: MenuOption, event: Event] }>()
const slots = defineSlots<{ default?(scope: { open: boolean }): any; trigger?(): any; label?(scope: { option: MenuOption }): any }>()
const forwarded = useForwardProps(reactiveOmit(props, "options", "renderLabel", "triggerLabel"))

const Entries = () => menuEntries(props.options ?? [], {
  item: DropdownMenuItem, sub: DropdownMenuSub, subTrigger: DropdownMenuSubTrigger, subContent: DropdownMenuSubContent,
}, option => slots.label?.({ option }) ?? renderContent(option.renderLabel ?? props.renderLabel ?? option.label, { option }),
(option, event) => emit("select", option, event))
</script>

<template>
  <DropdownMenuRoot data-sv-ui data-slot="dropdown-menu" v-bind="forwarded" v-slot="scope" @update:open="emit('update:open', $event)">
    <slot v-bind="scope">
      <DropdownMenuTrigger v-if="$slots.trigger" as-child><slot name="trigger" /></DropdownMenuTrigger>
      <DropdownMenuTrigger v-else>{{ triggerLabel ?? "Menu" }}</DropdownMenuTrigger>
      <DropdownMenuContent><Entries /></DropdownMenuContent>
    </slot>
  </DropdownMenuRoot>
</template>
