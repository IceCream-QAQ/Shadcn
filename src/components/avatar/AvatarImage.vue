<script setup lang="ts">
import type { AvatarImageEmits, AvatarImageProps } from "reka-ui"
import { AvatarImage } from "reka-ui"

defineOptions({ name: "SAvatarImage" })

const props = defineProps<AvatarImageProps>()
const emit = defineEmits<AvatarImageEmits>()
</script>

<template>
  <AvatarImage
    data-sv-ui
    data-slot="avatar-image"
    v-bind="props"
    @loading-status-change="emit('loadingStatusChange', $event)"
    class="sv:aspect-square sv:size-full"
  >
    <slot />
  </AvatarImage>
</template>
