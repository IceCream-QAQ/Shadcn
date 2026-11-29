<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Separator } from "../separator/index.js"

defineOptions({ name: "SFieldSeparator" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="field-separator"
    :data-content="!!$slots.default"
    :class="cn(
      'sv:relative sv:-my-2 sv:h-5 sv:text-sm sv:group-data-[variant=outline]/field-group:-mb-2',
      props.class,
    )"
  >
    <Separator data-sv-ui class="sv:absolute sv:inset-0 sv:top-1/2" />
    <span
      data-sv-ui
      v-if="$slots.default"
      class="sv:bg-background sv:text-muted-foreground sv:relative sv:mx-auto sv:block sv:w-fit sv:px-2"
      data-slot="field-separator-content"
    >
      <slot />
    </span>
  </div>
</template>
