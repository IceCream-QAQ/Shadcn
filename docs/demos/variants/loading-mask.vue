<template>
  <div class="sv:grid sv:gap-3">
    <s-switch v-model="busy" label="加载中" />
    <s-loading-mask :loading="busy" text="正在加载记录">
      <s-input default-value="工单记录" aria-label="工单记录" />
    </s-loading-mask>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SLoadingMask } from '@icecreamqaq/shadcn/spinner'
import { SSwitch } from '@icecreamqaq/shadcn/switch'
import { SInput } from '@icecreamqaq/shadcn/input'
const busy = ref(false)
</script>
