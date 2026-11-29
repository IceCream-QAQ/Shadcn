<script lang="ts" setup>
import type { HTMLAttributes } from "vue"

import type { CollectionItem } from "../../lib/collection.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import BreadcrumbItem from "./BreadcrumbItem.vue"
import BreadcrumbLink from "./BreadcrumbLink.vue"
import BreadcrumbPage from "./BreadcrumbPage.vue"
import BreadcrumbList from "./BreadcrumbList.vue"
import BreadcrumbSeparator from "./BreadcrumbSeparator.vue"

defineOptions({ name: "SBreadcrumb" })

const props = defineProps<{
  items?: readonly CollectionItem<string | number>[]; renderLabel?: RenderContent<{ item: CollectionItem<string | number> }>; class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <nav
    data-sv-ui
    aria-label="breadcrumb"
    data-slot="breadcrumb"
    :class="props.class"
  >
    <slot>
      <BreadcrumbList><template v-for="(item, index) in items" :key="item.value">
        <BreadcrumbSeparator v-if="index" />
        <BreadcrumbItem><BreadcrumbLink v-if="item.href && !item.disabled" :href="item.href"><slot name="label" :item="item"><ContentOutlet :content="renderLabel ?? item.label" :scope="{ item }" /></slot></BreadcrumbLink>
          <BreadcrumbPage v-else><slot name="label" :item="item"><ContentOutlet :content="renderLabel ?? item.label" :scope="{ item }" /></slot></BreadcrumbPage></BreadcrumbItem>
      </template></BreadcrumbList>
    </slot>
  </nav>
</template>
