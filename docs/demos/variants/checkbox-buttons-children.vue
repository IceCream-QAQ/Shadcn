<template>
  <s-checkbox-group :default-value="['name']" aria-label="可见列">
    <s-checkbox-button value="name" label="姓名" />
    <s-checkbox-button value="team"><template #label>所属团队</template></s-checkbox-button>
    <s-checkbox-button value="phone">联系电话</s-checkbox-button>
  </s-checkbox-group>
</template>

<script setup lang="ts">
import { SCheckboxButton, SCheckboxGroup } from "@icecreamqaq/shadcn/checkbox-group"
</script>
