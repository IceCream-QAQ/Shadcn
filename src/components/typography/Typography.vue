<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { typographyStyles, type TypographyVariant } from "./index.js"

defineOptions({ name: "STypography" })

const props = withDefaults(defineProps<{ variant?: TypographyVariant, class?: HTMLAttributes["class"] }>(), { variant: "p" })
</script>

<template>
  <component :is="typographyStyles[variant][0]" data-sv-ui :class="cn(typographyStyles[variant][1], props.class)">
    <slot />
  </component>
</template>
