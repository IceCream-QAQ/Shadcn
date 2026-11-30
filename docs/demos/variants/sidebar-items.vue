<template>
  <s-sidebar-provider class="sv:min-h-0">
    <s-sidebar collapsible="none" default-value="inbox" :items="items" />
  </s-sidebar-provider>
</template>

<script setup lang="ts">
import { SSidebar, SSidebarProvider, type SidebarItemOption } from '@icecreamqaq/shadcn/sidebar'

const items: SidebarItemOption[] = [
  { key: 'workspace', label: '工作区', type: 'group', children: [
    { key: 'inbox', label: '收件箱', badge: '3' },
    { key: 'drafts', label: '草稿' },
  ] },
]
</script>
