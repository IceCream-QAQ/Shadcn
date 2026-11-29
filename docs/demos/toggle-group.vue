<template>
  <s-toggle-group v-model="days" type="multiple" variant="outline" aria-label="重复提醒日期">
    <s-toggle-group-item v-for="day in ['周一', '周二', '周三', '周四', '周五']" :key="day" :value="day">
      {{ day }}
    </s-toggle-group-item>
  </s-toggle-group>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SToggleGroup, SToggleGroupItem } from "@icecreamqaq/shadcn/toggle-group"

const days = ref(["周一", "周三"])
</script>
