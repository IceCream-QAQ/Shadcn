<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { computed } from "vue"
import { useCommand } from "./index.js"

defineOptions({ name: "SCommandEmpty" })

const props = defineProps<PrimitiveProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const { filterState } = useCommand()
const isRender = computed(() => !!filterState.search && filterState.filtered.count === 0,
)
</script>

<template>
  <Primitive
    data-sv-ui
    v-if="isRender"
    data-slot="command-empty"
    v-bind="delegatedProps" :class="cn('sv:py-6 sv:text-center sv:text-sm', props.class)"
  >
    <slot />
  </Primitive>
</template>
