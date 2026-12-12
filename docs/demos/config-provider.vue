<template>
  <div class="locale-demo">
    <label>语言 <select v-model="language"><option value="zh-CN">简体中文</option><option value="en-US">English</option></select></label>
    <s-config-provider :locale="language">
      <s-date-range-picker />
      <s-number-field :default-value="30" :aria-label="language === 'zh-CN' ? '超时时间' : 'Timeout'" :format-options="{ style: 'unit', unit: 'second', unitDisplay: 'long' }" />
      <s-pagination :total="120" :default-items-per-page="30" :page-sizes="[30, 60]" show-total />
    </s-config-provider>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SConfigProvider } from '@icecreamqaq/shadcn/config-provider'
import { SDateRangePicker } from '@icecreamqaq/shadcn/date-picker'
import { SNumberField } from '@icecreamqaq/shadcn/number-field'
import { SPagination } from '@icecreamqaq/shadcn/pagination'
const language = ref('zh-CN')
</script>

<style scoped>
.locale-demo { display: grid; width: min(100%, 28rem); gap: .75rem; }
</style>
