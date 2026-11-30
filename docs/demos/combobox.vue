<template>
  <s-combobox v-model="city" aria-label="选择城市" placeholder="选择城市" search-placeholder="搜索城市、拼音或代码">
    <s-option-group label="华东">
      <s-option value="SHA" text-value="上海 Shanghai SHA">上海</s-option>
      <s-option value="HGH" text-value="杭州 Hangzhou HGH">杭州</s-option>
    </s-option-group>
    <s-option-group label="西南">
      <s-option value="CTU" text-value="成都 Chengdu CTU">
        <template #label><strong>成都</strong><small class="sv:ml-1 sv:text-muted-foreground">CTU</small></template>
      </s-option>
    </s-option-group>
    <template #empty>没有匹配的城市</template>
  </s-combobox>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SCombobox, SOption, SOptionGroup } from '@icecreamqaq/shadcn/combobox'

const city = ref<string>()
</script>
