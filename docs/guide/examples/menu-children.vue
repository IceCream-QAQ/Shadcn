<template>
  <s-select v-model="page" aria-label="快捷跳转">
    <s-select-item value="members">成员</s-select-item>
    <s-select-item value="billing">账单</s-select-item>
  </s-select>
  <s-menu v-model="page" :default-expanded-keys="['settings']" aria-label="设置导航">
    <s-sub-menu value="settings" label="设置">
      <s-menu-item value="members">成员</s-menu-item>
      <s-menu-item value="billing">账单</s-menu-item>
    </s-sub-menu>
  </s-menu>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SMenu, SMenuItem, SSelect, SSelectItem, SSubMenu } from '@icecreamqaq/shadcn'

const page = ref('members')
</script>
