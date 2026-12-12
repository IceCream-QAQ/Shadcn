<script lang="ts" setup>
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { HTMLAttributes } from "vue"

import type { BreadcrumbEntry } from "./types.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import BreadcrumbItem from "./BreadcrumbItem.vue"
import { declarationNodes, RenderNodes } from "../../lib/declaration-nodes.js"
import { DisplayContent } from "../../lib/display.js"
import BreadcrumbList from "./BreadcrumbList.vue"
import BreadcrumbSeparator from "./BreadcrumbSeparator.vue"

defineOptions({ name: "SBreadcrumb" })

const props = defineProps<{
  locale?: LocaleValue
  items?: readonly BreadcrumbEntry[]; renderLabel?: RenderContent<{ item: BreadcrumbEntry }>; class?: HTMLAttributes["class"]
}>()
const { messages } = useComponentLocale(() => props.locale)
defineSlots<{ default?(): any; label?(scope: { item: BreadcrumbEntry }): any; separator?(scope: { index: number }): any }>()
</script>

<template>
  <nav
    data-sv-ui
    :aria-label="messages.breadcrumb"
    data-slot="breadcrumb"
    :class="props.class"
  >
    <BreadcrumbList>
      <template v-if="$slots.default">
        <template v-for="(node, index) in declarationNodes($slots.default(), [BreadcrumbItem])" :key="node.key ?? index">
          <BreadcrumbSeparator v-if="index"><slot name="separator" :index="index" /></BreadcrumbSeparator>
          <RenderNodes :nodes="[node]" />
        </template>
      </template>
      <template v-else>
        <template v-for="(item, index) in items" :key="item.value">
          <BreadcrumbSeparator v-if="index"><slot name="separator" :index="index" /></BreadcrumbSeparator>
          <BreadcrumbItem :href="item.href" :as="item.as" :as-child="item.asChild" :disabled="item.disabled" :ellipsis="item.ellipsis"
            :current="item.current ?? (!item.href && !item.as && index === (items?.length ?? 0) - 1)" @click="item.onClick?.($event)">
            <slot name="label" :item="item">
              <ContentOutlet v-if="renderLabel != null" :content="renderLabel" :scope="{ item }" />
              <DisplayContent v-else :value="item.label" />
            </slot>
          </BreadcrumbItem>
        </template>
      </template>
    </BreadcrumbList>
  </nav>
</template>
