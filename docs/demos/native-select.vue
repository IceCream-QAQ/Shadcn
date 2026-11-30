<template>
  <s-native-select v-model="zone" aria-label="工作时区">
    <optgroup label="亚洲">
      <option value="Asia/Shanghai">上海</option>
      <option value="Asia/Tokyo">东京</option>
    </optgroup>
    <optgroup label="欧洲">
      <option value="Europe/London">伦敦</option>
    </optgroup>
  </s-native-select>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SNativeSelect } from "@icecreamqaq/shadcn/native-select"

const zone = ref("Asia/Shanghai")
</script>
