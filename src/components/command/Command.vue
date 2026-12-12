<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { ListboxRootEmits } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ListboxRoot, useFilter, useForwardPropsEmits } from "reka-ui"
import { computed, h, reactive, ref, shallowRef, type VNode, watch } from "vue"
import type { CommandProps, CommandOption } from "./types.js"
import { declarationNodes, RenderNodes } from "../../lib/declaration-nodes.js"
import { ContentOutlet } from "../../lib/render-content.js"
import CommandInput from "./CommandInput.vue"
import CommandList from "./CommandList.vue"
import CommandItem from "./CommandItem.vue"
import CommandGroup from "./CommandGroup.vue"
import CommandEmpty from "./CommandEmpty.vue"
import { provideCommandContext, type CommandSearchInput } from "./index.js"

defineOptions({ name: "SCommand" })

const props = withDefaults(defineProps<CommandProps & { locale?: LocaleValue }>(), {
  autoFocus: true,
  modelValue: undefined,
  highlightOnHover: true,
})
const { messages } = useComponentLocale(() => props.locale)
const emits = defineEmits<ListboxRootEmits & { "update:search": [value: string] }>()

const delegatedProps = reactiveOmit(props, "locale", "class", "search", "defaultSearch", "options", "placeholder", "ariaLabel", "autoFocus", "renderOption")
const slots = defineSlots<{
  default?(): VNode[]
  option?(scope: { option: CommandOption }): VNode[]
  empty?(): VNode[]
}>()
function optionNode(option: CommandOption, index: number, disabled = false) {
  const render = option.renderLabel ?? props.renderOption
  return h(CommandItem, {
    key: option.key ?? (typeof option.value === "string" || typeof option.value === "number" ? option.value : index),
    value: option.value, disabled: disabled || option.disabled, textValue: option.textValue, label: option.label,
    shortcut: option.shortcut, onSelect: option.onSelect,
  }, slots.option || render ? { label: () => slots.option?.({ option }) ?? h(ContentOutlet, { content: render, scope: { option, label: option.label } }) } : {})
}
const Options = () => (props.options ?? []).map((entry, i) => "options" in entry
  ? h(CommandGroup, { key: entry.key ?? i, label: entry.label, separator: entry.separator, disabled: entry.disabled }, () => entry.options.map((item, j) => optionNode(item, j, entry.disabled)))
  : optionNode(entry, i))

const forwarded = useForwardPropsEmits(delegatedProps, emits)

const allItems = ref<Map<string, string>>(new Map())
const allGroups = ref<Map<string, Set<string>>>(new Map())

const { contains } = useFilter({ sensitivity: "base" })
const localSearch = ref(props.defaultSearch ?? "")
const searchInput = shallowRef<CommandSearchInput>()
function registerSearchInput(input: CommandSearchInput) {
  searchInput.value = input
  if (props.defaultSearch === undefined && input.initial !== undefined) localSearch.value = input.initial
  return () => { if (searchInput.value === input) searchInput.value = undefined }
}
const filterState = reactive({
  search: computed({
    get: () => props.search ?? searchInput.value?.value() ?? localSearch.value,
    set(value: string) {
      if (props.search === undefined && searchInput.value?.value() === undefined) localSearch.value = value
      searchInput.value?.update(value)
      emits("update:search", value)
    },
  }),
  filtered: {
    /** The count of all visible items. */
    count: 0,
    /** Map from visible item id to its search score. */
    items: new Map() as Map<string, number>,
    /** Set of groups with at least one visible item. */
    groups: new Set() as Set<string>,
  },
})

function filterItems() {
  if (!filterState.search) {
    filterState.filtered.count = allItems.value.size
    // Do nothing, each item will know to show itself because search is empty
    return
  }

  // Reset the groups
  filterState.filtered.groups = new Set()
  let itemCount = 0

  // Check which items should be included
  for (const [id, value] of allItems.value) {
    const score = contains(value, filterState.search)
    filterState.filtered.items.set(id, score ? 1 : 0)
    if (score)
      itemCount++
  }

  // Check which groups have at least 1 item shown
  for (const [groupId, group] of allGroups.value) {
    for (const itemId of group) {
      if (filterState.filtered.items.get(itemId)! > 0) {
        filterState.filtered.groups.add(groupId)
        break
      }
    }
  }

  filterState.filtered.count = itemCount
}

watch([() => filterState.search, allItems, allGroups], () => {
  filterItems()
}, { deep: true })

provideCommandContext({
  registerSearchInput,
  allItems,
  allGroups,
  filterState,
})
</script>

<template>
  <ListboxRoot
    data-sv-ui
    data-slot="command"
    v-bind="forwarded"
    :class="cn('sv:bg-popover sv:text-popover-foreground sv:flex sv:h-full sv:w-full sv:flex-col sv:overflow-hidden sv:rounded-md', props.class)"
  >
    <CommandInput :auto-focus="autoFocus" :placeholder="placeholder" :aria-label="ariaLabel ?? placeholder ?? messages.search" />
    <CommandList>
      <CommandEmpty><slot name="empty">{{ messages.noResults }}</slot></CommandEmpty>
      <RenderNodes v-if="slots.default" :nodes="declarationNodes(slots.default(), [CommandItem, CommandGroup])" />
      <Options v-else />
    </CommandList>
  </ListboxRoot>
</template>
