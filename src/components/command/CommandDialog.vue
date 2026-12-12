<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { DialogRootEmits, DialogRootProps, ListboxRootEmits } from "reka-ui"
import { reactiveOmit, reactivePick } from "@vueuse/core"
import { DialogRoot, DialogTrigger, useForwardProps } from "reka-ui"
import DialogContent from "../dialog/DialogContent.vue"
import DialogHeader from "../dialog/DialogHeader.vue"
import DialogTitle from "../dialog/DialogTitle.vue"
import DialogDescription from "../dialog/DialogDescription.vue"
import { DisplayContent } from "../../lib/display.js"
import type { DisplayAble } from "../../lib/display-able.js"
import Command from "./Command.vue"
import type { CommandProps, CommandOption } from "./types.js"

defineOptions({ name: "SCommandDialog", inheritAttrs: false })
const props = withDefaults(defineProps<DialogRootProps & CommandProps & {
  locale?: LocaleValue
  title?: DisplayAble; description?: DisplayAble
}>(), { open: undefined })
const { messages } = useComponentLocale(() => props.locale)
const emit = defineEmits<DialogRootEmits & ListboxRootEmits & { "update:search": [value: string] }>()
defineSlots<{ trigger?(scope: { open: boolean }): any; default?(scope: { open: boolean; close: () => void }): any; option?(scope: { option: CommandOption }): any; empty?(): any; title?(): any; description?(): any }>()
const forwarded = useForwardProps(reactivePick(props, "open", "defaultOpen", "modal", "unmountOnHide"))
const command = useForwardProps(reactiveOmit(props, "locale", "open", "defaultOpen", "modal", "unmountOnHide", "title", "description"))
</script>

<template>
  <DialogRoot v-bind="forwarded" v-slot="scope" @update:open="emit('update:open', $event)">
    <DialogTrigger v-if="$slots.trigger" as-child><slot name="trigger" v-bind="scope" /></DialogTrigger>
    <DialogContent class="sv:overflow-hidden sv:p-0">
      <DialogHeader class="sv:sr-only">
        <DialogTitle><slot name="title"><DisplayContent :value="title ?? messages.commandPalette" /></slot></DialogTitle>
        <DialogDescription><slot name="description"><DisplayContent :value="description ?? messages.commandDescription" /></slot></DialogDescription>
      </DialogHeader>
      <Command v-bind="{ ...$attrs, ...command }" @update:search="emit('update:search', $event)"
        @update:model-value="emit('update:modelValue', $event)" @highlight="emit('highlight', $event)"
        @invalid="emit('invalid', $event)" @entry-focus="emit('entryFocus', $event)" @leave="emit('leave', $event)">
        <template v-if="$slots.default" #default><slot v-bind="scope" /></template>
        <template v-if="$slots.option" #option="item"><slot name="option" v-bind="item" /></template>
        <template v-if="$slots.empty" #empty><slot name="empty" /></template>
      </Command>
    </DialogContent>
  </DialogRoot>
</template>
