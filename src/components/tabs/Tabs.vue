<script setup lang="ts">
import type { TabsRootEmits, TabsRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { TabsRoot, useForwardPropsEmits } from "reka-ui"

import type { CollectionItem } from "../../lib/collection.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import TabsList from "./TabsList.vue"
import TabsTrigger from "./TabsTrigger.vue"
import TabsContent from "./TabsContent.vue"

defineOptions({ name: "STabs" })

const props = defineProps<TabsRootProps & { items?: readonly CollectionItem<string | number>[]; renderLabel?: RenderContent<{ item: CollectionItem<string | number> }>; class?: HTMLAttributes["class"] }>()
const emits = defineEmits<TabsRootEmits>()

const delegatedProps = reactiveOmit(props, "items", "renderLabel", "class")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <TabsRoot
    data-sv-ui
    v-slot="slotProps"
    data-slot="tabs"
    v-bind="forwarded"
    :class="cn('sv:flex sv:flex-col sv:gap-2', props.class)"
  >
    <slot v-bind="slotProps">
      <TabsList>
        <TabsTrigger v-for="item in items" :key="item.value" :value="item.value" :disabled="item.disabled">
          <slot name="label" :item="item"><ContentOutlet :content="renderLabel ?? item.label" :scope="{ item }" /></slot>
        </TabsTrigger>
      </TabsList>
      <TabsContent v-for="item in items" :key="item.value" :value="item.value"><slot name="content" :item="item"><ContentOutlet :content="item.content" :scope="{ item }" /></slot></TabsContent>
    </slot>
  </TabsRoot>
</template>
