<template>
  <div class="sv:grid sv:gap-3">
    <s-checkbox v-model="subscribed" label="订阅每周更新" />
    <s-checkbox default-value="indeterminate">
      <template #label="{ state }">
        同步文件
        <small v-if="state === 'indeterminate'" aria-hidden="true" class="sv:text-muted-foreground">部分已选</small>
      </template>
      <template #indicator="{ state }"><span aria-hidden="true">{{ state === 'indeterminate' ? '−' : '✓' }}</span></template>
    </s-checkbox>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SCheckbox } from "@icecreamqaq/shadcn/checkbox"

const subscribed = ref<boolean | "indeterminate">(true)
</script>
