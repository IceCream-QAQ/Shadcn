<script setup lang="ts">
import type { MenubarRootEmits, MenubarRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { useSlots } from "vue"
import type { MenuOption } from "../menu/types.js"
import { ContentOutlet, renderContent, type RenderContent } from "../../lib/render-content.js"
import { menuEntries } from "../../lib/menu-entries.js"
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
const slots = useSlots()
const Entries = ({ options }: { options: readonly MenuOption[] }) => menuEntries(options, {
  item: MenubarItem, sub: MenubarSub, subTrigger: MenubarSubTrigger, subContent: MenubarSubContent,
}, option => slots.label?.({ option }) ?? renderContent(option.renderLabel ?? props.renderLabel ?? option.label, { option }),
(option, event) => emits("select", option, event))

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <MenubarRoot
    data-sv-ui
    v-slot="slotProps"
    data-slot="menubar"
    v-bind="forwarded"
    :class="
      cn(
        'sv:bg-background sv:flex sv:h-9 sv:items-center sv:gap-1 sv:rounded-md sv:border sv:p-1 sv:shadow-xs',
        props.class,
      )
    "
  >
    <slot v-bind="slotProps">
      <MenubarMenu v-for="option in options" :key="option.key" :value="String(option.key)">
        <MenubarTrigger :disabled="option.disabled"><slot name="label" :option="option"><ContentOutlet :content="option.renderLabel ?? renderLabel ?? option.label" :scope="{ option }" /></slot></MenubarTrigger>
        <MenubarContent><Entries :options="option.children ?? [option]" /></MenubarContent>
      </MenubarMenu>
    </slot>
  </MenubarRoot>
</template>
