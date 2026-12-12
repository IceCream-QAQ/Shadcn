<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { HTMLAttributes } from "vue"
import { PanelLeft } from "@lucide/vue"
import { cn } from "../../lib/cn.js"
import { Button } from "../button/index.js"
import { useSidebar } from "./utils.js"

defineOptions({ name: "SSidebarTrigger" })

const props = defineProps<{
  locale?: LocaleValue
  class?: HTMLAttributes["class"]
}>()
const { messages } = useComponentLocale(() => props.locale)
const { toggleSidebar } = useSidebar()
</script>

<template>
  <Button
    data-sv-ui
    data-sidebar="trigger"
    data-slot="sidebar-trigger"
    variant="ghost"
    size="icon"
    :class="cn('sv:h-7 sv:w-7', props.class)"
    @click="toggleSidebar"
  >
    <PanelLeft />
    <span data-sv-ui class="sv:sr-only">{{ messages.toggleSidebar }}</span>
  </Button>
</template>
