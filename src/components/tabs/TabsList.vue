<script setup lang="ts">
import type { TabsListProps } from "reka-ui"
import { onBeforeUnmount, onMounted, useTemplateRef, type HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { TabsList } from "reka-ui"

defineOptions({ name: "STabsList" })

const props = defineProps<TabsListProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
const list = useTemplateRef<InstanceType<typeof TabsList>>("list")
let cleanup: (() => void) | undefined
function observeSelectedTab(strip: HTMLElement) {
  let frame = 0
  function reveal() {
    frame = 0
    const selected = strip.querySelector<HTMLElement>(':scope > [role="tab"][aria-selected="true"]')
    if (!selected) return
    const bounds = strip.getBoundingClientRect(), item = selected.getBoundingClientRect()
    const vertical = strip.getAttribute("aria-orientation") === "vertical"
    const start = vertical ? bounds.top + strip.clientTop : bounds.left + strip.clientLeft
    const size = vertical ? strip.clientHeight : strip.clientWidth
    const before = (vertical ? item.top : item.left) - start
    const after = (vertical ? item.bottom : item.right) - (start + size)
    const delta = before < 0 && after > 0 ? 0 : before < 0 ? before : after > 0 ? after : 0
    if (delta && size) {
      if (vertical) strip.scrollTop += delta
      else strip.scrollLeft += delta
    }
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(reveal) }
  const resize = new ResizeObserver(schedule)
  function observeItems() {
    resize.disconnect()
    resize.observe(strip)
    for (const child of strip.children) resize.observe(child)
    schedule()
  }
  const mutations = new MutationObserver(records => {
    if (records.some(record => record.type === "childList" && record.target === strip)) observeItems()
    else schedule()
  })
  mutations.observe(strip, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-selected", "aria-orientation", "dir"] })
  for (let parent = strip.parentElement; parent; parent = parent.parentElement)
    mutations.observe(parent, { attributes: true, attributeFilter: ["dir"] })
  observeItems()
  return () => { mutations.disconnect(); resize.disconnect(); cancelAnimationFrame(frame) }
}
onMounted(() => {
  const strip = list.value?.$el
  if (strip instanceof HTMLElement) cleanup = observeSelectedTab(strip)
})
onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <TabsList
    ref="list"
    data-sv-ui
    data-slot="tabs-list"
    data-variant="default"
    v-bind="delegatedProps"
    :class="cn(
      'sv:bg-muted sv:text-muted-foreground sv:inline-flex sv:h-9 sv:w-fit sv:min-w-0 sv:max-w-full sv:overflow-auto sv:items-center sv:justify-start sv:rounded-lg sv:p-0.75 sv:aria-[orientation=vertical]:h-auto sv:aria-[orientation=vertical]:shrink-0 sv:aria-[orientation=vertical]:flex-col sv:aria-[orientation=vertical]:items-stretch',
      props.class,
    )"
  >
    <slot />
  </TabsList>
</template>
