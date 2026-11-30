<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { ButtonGroupVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { buttonGroupVariants } from "./index.js"

import { RenderNodes, slotNodes } from "../../lib/declaration-nodes.js"
import ButtonGroupSeparator from "./ButtonGroupSeparator.vue"

defineOptions({ name: "SButtonGroup" })

const props = withDefaults(defineProps<{
  class?: HTMLAttributes["class"]
  separated?: boolean
  orientation?: ButtonGroupVariants["orientation"]
}>(), { separated: undefined })
</script>

<template>
  <div
    data-sv-ui
    role="group"
    data-slot="button-group"
    :data-orientation="props.orientation"
    :class="cn(buttonGroupVariants({ orientation: props.orientation }), props.class)"
  >
    <template v-if="separated ?? !!$slots.separator">
      <template v-for="(node, index) in slotNodes($slots.default?.())" :key="node.key ?? index">
        <slot v-if="index" name="separator" :index="index">
          <ButtonGroupSeparator :orientation="orientation === 'vertical' ? 'horizontal' : 'vertical'" />
        </slot>
        <RenderNodes :nodes="[node]" />
      </template>
    </template>
    <slot v-else />
  </div>
</template>
