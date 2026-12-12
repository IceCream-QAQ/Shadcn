<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { DropdownMenuRootEmits, DropdownMenuRootProps } from "reka-ui"
import { DropdownMenuRoot, useForwardProps } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import type { DropdownMenuContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import type { MenuOption } from "../menu/types.js"
import { createMenuEntries, menuLabel } from "../../lib/menu-entries.js"
import { menuDeclarations } from "../menu/declarations.js"
import DropdownMenuGroup from "./DropdownMenuGroup.vue"
import DropdownMenuLabel from "./DropdownMenuLabel.vue"
import DropdownMenuSeparator from "./DropdownMenuSeparator.vue"
import DropdownMenuShortcut from "./DropdownMenuShortcut.vue"
import DropdownMenuCheckboxItem from "./DropdownMenuCheckboxItem.vue"
import DropdownMenuRadioGroup from "./DropdownMenuRadioGroup.vue"
import DropdownMenuRadioItem from "./DropdownMenuRadioItem.vue"
import { type RenderContent } from "../../lib/render-content.js"
import DropdownMenuTrigger from "./DropdownMenuTrigger.vue"
import Button from "../button/Button.vue"
import DropdownMenuContent from "./DropdownMenuContent.vue"
import DropdownMenuItem from "./DropdownMenuItem.vue"
import DropdownMenuSub from "./DropdownMenuSub.vue"
import DropdownMenuSubTrigger from "./DropdownMenuSubTrigger.vue"
import DropdownMenuSubContent from "./DropdownMenuSubContent.vue"

defineOptions({ name: "SDropdownMenu" })
type Props = DropdownMenuRootProps & {
  options?: readonly MenuOption[]
  triggerLabel?: DisplayAble
  contentProps?: DropdownMenuContentProps & HTMLAttributes
  renderLabel?: RenderContent<{ option: MenuOption }>
}
const props = defineProps<Props & { locale?: LocaleValue }>()
const { messages } = useComponentLocale(() => props.locale)
const emit = defineEmits<DropdownMenuRootEmits & { select: [option: MenuOption, event: Event] }>()
const slots = defineSlots<{ default?(scope: { open: boolean }): any; trigger?(scope: { open: boolean }): any; "trigger-label"?(): any; label?(scope: { option: MenuOption }): any }>()
const forwarded = useForwardProps(reactiveOmit(props, "locale", "options", "renderLabel", "triggerLabel", "contentProps"))

const renderEntries = createMenuEntries({
  item: DropdownMenuItem, sub: DropdownMenuSub, subTrigger: DropdownMenuSubTrigger, subContent: DropdownMenuSubContent,
  group: DropdownMenuGroup, label: DropdownMenuLabel, separator: DropdownMenuSeparator, shortcut: DropdownMenuShortcut,
  checkbox: DropdownMenuCheckboxItem, radioGroup: DropdownMenuRadioGroup, radio: DropdownMenuRadioItem,
}, option => menuLabel(option, slots.label, props.renderLabel), (option, event) => emit("select", option, event))
const Entries = ({ open }: { open: boolean }) => renderEntries(slots.default ? menuDeclarations(slots.default({ open })) : props.options ?? [])
</script>

<template>
  <DropdownMenuRoot v-slot="scope" data-sv-ui data-slot="dropdown-menu" v-bind="forwarded" @update:open="emit('update:open', $event)">
    <DropdownMenuTrigger v-if="$slots.trigger" as-child><slot name="trigger" v-bind="scope" /></DropdownMenuTrigger>
    <DropdownMenuTrigger v-else as-child>
      <Button type="button" variant="outline"><slot name="trigger-label"><DisplayContent :value="triggerLabel ?? messages.menu" /></slot></Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent v-bind="contentProps"><Entries :open="scope.open" /></DropdownMenuContent>
  </DropdownMenuRoot>
</template>
