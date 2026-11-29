<script setup lang="ts">
import type { AvatarImageProps } from "reka-ui"
import { AvatarImage } from "reka-ui"

defineOptions({ name: "SAvatarImage" })

const props = defineProps<AvatarImageProps>()
</script>

<template>
  <AvatarImage
    data-sv-ui
    data-slot="avatar-image"
    v-bind="props"
    class="sv:aspect-square sv:size-full"
  >
    <slot />
  </AvatarImage>
</template>
