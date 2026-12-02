<template>
  <div class="sv:flex sv:items-center sv:gap-3">
    <s-button-group orientation="vertical" separated aria-label="切换楼层">
      <s-button type="button" variant="secondary" :disabled="floor >= 3" @click="floor++">上一层</s-button>
      <s-button type="button" variant="secondary" :disabled="floor <= 1" @click="floor--">下一层</s-button>
    </s-button-group>
    <output aria-label="当前楼层">第 {{ floor }} 层</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import { SButtonGroup } from "@icecreamqaq/shadcn/button-group"

const floor = ref(2)
</script>
