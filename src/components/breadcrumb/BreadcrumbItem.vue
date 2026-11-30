<script lang="ts" setup>
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

import type { PrimitiveProps } from "reka-ui"
import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import BreadcrumbLink from "./BreadcrumbLink.vue"
import BreadcrumbPage from "./BreadcrumbPage.vue"
import BreadcrumbEllipsis from "./BreadcrumbEllipsis.vue"

defineOptions({ name: "SBreadcrumbItem", inheritAttrs: false })

const props = defineProps<PrimitiveProps & {
  href?: string
  current?: boolean
  disabled?: boolean
  ellipsis?: boolean
  label?: DisplayAble
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <li
    data-sv-ui
    data-slot="breadcrumb-item"
    :class="cn('sv:inline-flex sv:items-center sv:gap-1.5', props.class)"
  >
    <BreadcrumbEllipsis v-if="ellipsis" />
    <span v-else-if="disabled" aria-disabled="true"><slot name="label"><slot><DisplayContent :value="label" /></slot></slot></span>
    <BreadcrumbPage v-else-if="current || (!href && !as)" v-bind="$attrs">
      <slot name="label"><slot><DisplayContent :value="label" /></slot></slot>
    </BreadcrumbPage>
    <BreadcrumbLink v-else v-bind="$attrs" :as="as" :as-child="asChild" :href="href">
      <slot name="label"><slot><DisplayContent :value="label" /></slot></slot>
    </BreadcrumbLink>
  </li>
</template>
