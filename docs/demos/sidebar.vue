<template>
  <div class="workspace">
    <s-sidebar-provider class="sv:min-h-0">
      <s-sidebar v-model="current" collapsible="none">
        <s-sidebar-group label="团队空间">
          <s-sidebar-menu-item v-for="section in sections" :key="section" :value="section" :label="section" />
        </s-sidebar-group>
      </s-sidebar>
      <template #main><output class="pane">{{ current }}</output></template>
    </s-sidebar-provider>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SSidebar, SSidebarGroup, SSidebarMenuItem, SSidebarProvider } from '@icecreamqaq/shadcn/sidebar'

const sections = ['项目总览', '团队成员', '活动记录']
const current = ref(sections[0])
</script>

<style scoped>
.workspace { width: min(100%, 26rem); overflow: hidden; border: 1px solid var(--sv-border); border-radius: var(--sv-radius); }
.workspace :deep([data-slot="sidebar"]) { --sv-sidebar-width: 46%; }
.pane { display: grid; flex: 1; place-items: center; padding: .75rem; font-size: .875rem; }
</style>
