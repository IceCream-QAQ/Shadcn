<template>
  <s-sidebar-provider class="workspace">
    <s-sidebar v-model="current" collapsible="none" class="local-sidebar">
      <s-sidebar-group label="团队空间">
        <s-sidebar-menu-item v-for="section in sections" :key="section" :value="section" :label="section" />
      </s-sidebar-group>
    </s-sidebar>
    <template #main><output class="pane">{{ current }}</output></template>
  </s-sidebar-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SSidebar, SSidebarGroup, SSidebarMenuItem, SSidebarProvider } from '@icecreamqaq/shadcn/sidebar'

const sections = ['项目总览', '团队成员', '活动记录']
const current = ref(sections[0])
</script>

<style scoped>
.workspace { min-height: 0; max-width: 26rem; overflow: hidden; border: 1px solid var(--sv-border); border-radius: var(--sv-radius); }
.local-sidebar { width: 46%; }
.pane { display: grid; flex: 1; place-items: center; padding: .75rem; font-size: .875rem; }
</style>
