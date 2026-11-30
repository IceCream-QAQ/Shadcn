<script setup lang="ts">
import type { ListboxRootEmits, ListboxRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ListboxRoot, useFilter, useForwardPropsEmits } from "reka-ui"
import { computed, h, reactive, ref, shallowRef, type VNode, watch } from "vue"
import { optionNodes, type SelectEntry, type SelectOption } from "../select/options.js"
import { renderContent, type RenderContent } from "../../lib/render-content.js"
import CommandInput from "./CommandInput.vue"
import CommandList from "./CommandList.vue"
import CommandItem from "./CommandItem.vue"
import CommandGroup from "./CommandGroup.vue"
import CommandEmpty from "./CommandEmpty.vue"
import { provideCommandContext, type CommandSearchInput } from "./index.js"

defineOptions({ name: "SCommand" })

const props = withDefaults(defineProps<ListboxRootProps & {
  class?: HTMLAttributes["class"]
  search?: string
  defaultSearch?: string
  options?: readonly SelectEntry[]
  placeholder?: string
  renderOption?: RenderContent<{ option: SelectOption }>
}>(), {
  modelValue: undefined,
  highlightOnHover: true,
})

const emits = defineEmits<ListboxRootEmits & { "update:search": [value: string] }>()

const delegatedProps = reactiveOmit(props, "class", "search", "defaultSearch", "options", "placeholder", "renderOption")
const slots = defineSlots<{
  default?(): VNode[]
  option?(scope: { option: SelectOption }): VNode[]
  empty?(): VNode[]
}>()
const Options = () => optionNodes(props.options ?? [], (option, key, disabled) => h(CommandItem, {
  key, value: option.value, disabled: disabled || option.disabled, textValue: option.label,
}, () => slots.option?.({ option }) ?? renderContent(option.renderLabel ?? props.renderOption ?? option.label, { option })),
(group, key, children) => h(CommandGroup, { key, heading: group.label }, children))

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
    <slot>
      <CommandInput :placeholder="placeholder" :aria-label="placeholder ?? 'Search'" />
      <CommandList><CommandEmpty><slot name="empty">No results.</slot></CommandEmpty><Options /></CommandList>
    </slot>
  </ListboxRoot>
</template>
