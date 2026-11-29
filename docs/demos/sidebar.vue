<template>
  <s-sidebar-provider class="workspace">
    <s-sidebar collapsible="none" class="local-sidebar">
      <s-sidebar-content>
        <s-sidebar-group>
          <s-sidebar-group-label>团队空间</s-sidebar-group-label>
          <s-sidebar-menu>
            <s-sidebar-menu-item v-for="section in sections" :key="section">
              <s-sidebar-menu-button :is-active="current === section" @click="current = section">
                {{ section }}
              </s-sidebar-menu-button>
            </s-sidebar-menu-item>
          </s-sidebar-menu>
        </s-sidebar-group>
      </s-sidebar-content>
    </s-sidebar>
    <output class="pane">{{ current }}</output>
  </s-sidebar-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SSidebar, SSidebarContent, SSidebarGroup, SSidebarGroupLabel, SSidebarMenu, SSidebarMenuButton, SSidebarMenuItem, SSidebarProvider } from '@icecreamqaq/shadcn/sidebar'

const sections = ['项目总览', '团队成员', '活动记录']
const current = ref(sections[0])
</script>

<style scoped>
.workspace { min-height: 0; max-width: 26rem; overflow: hidden; border: 1px solid var(--sv-border); border-radius: var(--sv-radius); }
.local-sidebar { width: 46%; }
.pane { display: grid; flex: 1; place-items: center; padding: .75rem; font-size: .875rem; }
</style>
