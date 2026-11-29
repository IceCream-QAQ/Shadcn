<template>
  <s-native-select v-model="zone" aria-label="工作时区">
    <s-native-select-opt-group label="亚洲">
      <s-native-select-option value="Asia/Shanghai">上海</s-native-select-option>
      <s-native-select-option value="Asia/Tokyo">东京</s-native-select-option>
    </s-native-select-opt-group>
    <s-native-select-opt-group label="欧洲">
      <s-native-select-option value="Europe/London">伦敦</s-native-select-option>
    </s-native-select-opt-group>
  </s-native-select>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SNativeSelect, SNativeSelectOptGroup, SNativeSelectOption } from "@icecreamqaq/shadcn/native-select"

const zone = ref("Asia/Shanghai")
</script>
