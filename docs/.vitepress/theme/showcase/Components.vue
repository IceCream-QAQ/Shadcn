<template>
  <section id="components" aria-labelledby="components-title">
    <div class="show-section-heading">
      <div><h2 id="components-title">Components</h2><p>试用基础控件、表单和弹层，查看它们在当前主题中的表现。</p></div>
    </div>
    <div class="show-components">
      <s-card title="Button">
        <div class="show-stack">
          <div v-for="(variants, i) in buttonRows" :key="i" class="show-row show-wrap">
            <s-button v-for="v in variants" :key="v" :variant="v" class="show-capitalize" @click="toast('Button · ' + v)">{{ v }}</s-button>
          </div>
          <div class="show-row show-wrap">
            <s-button size="sm" @click="toast('Button · Small')">Small</s-button><s-button size="lg" @click="toast('Button · Large')">Large</s-button>
            <s-button variant="outline" size="icon" :aria-pressed="favorite" aria-label="收藏" @click="favorite = !favorite"><heart :fill="favorite ? 'currentColor' : 'none'" aria-hidden="true" /></s-button>
            <s-button disabled><s-spinner class="show-spin" aria-hidden="true" />请稍候</s-button>
          </div>
        </div>
      </s-card>

      <s-card title="Badge · Avatar · Kbd">
        <div class="show-stack">
          <div class="show-row show-wrap">
            <s-badge>Default</s-badge><s-badge variant="secondary">Secondary</s-badge><s-badge variant="outline">Outline</s-badge><s-badge variant="destructive">Destructive</s-badge><s-badge class="show-verified"><check aria-hidden="true" />Verified</s-badge><s-badge variant="outline"><i class="show-dot show-online" />在线</s-badge>
          </div>
          <div class="show-between show-wrap">
            <div class="show-avatar-group" aria-label="团队成员"><s-avatar v-for="[initials, tone] in avatars" :key="initials" :class="['show-avatar', tone]" :fallback="initials" /></div>
            <span class="show-row"><s-kbd v-for="key in ['Ctrl', 'Shift', 'P']" :key="key">{{ key }}</s-kbd></span>
          </div>
        </div>
      </s-card>

      <s-card title="Input · Textarea · OTP">
        <div class="show-stack">
          <form :action="withBase('/components/#catalog')" role="search" aria-label="搜索组件目录">
            <s-input name="q" type="search" placeholder="搜索组件…" aria-label="搜索组件"><template #prefix><search aria-hidden="true" /></template><template #suffix><s-kbd>↵</s-kbd></template></s-input>
          </form>
          <form class="show-row" @submit.prevent="toast.success('已订阅示例发布通知')"><s-input type="email" required class="show-grow" aria-label="订阅邮箱" placeholder="订阅邮箱"><template #prefix><mail aria-hidden="true" /></template></s-input><s-button type="submit">订阅</s-button></form>
          <s-field class="show-field" label="验证码" description="输入六位数字，或直接粘贴验证码。">
            <s-input-otp :maxlength="6" :groups="[3, 3]" inputmode="numeric" pattern="^[0-9]*$" aria-label="六位示例验证码" @complete="toast.success('验证码已填满')" />
          </s-field>
        </div>
      </s-card>

      <s-card title="Checkbox · Radio · Switch">
        <div class="show-stack">
          <div class="show-grid-two">
            <div class="show-stack"><s-checkbox :default-value="true" label="接受条款" /><s-checkbox default-value="indeterminate" label="部分选中" /><s-checkbox disabled label="已禁用" /></div>
            <s-radio-group default-value="默认" orientation="vertical" aria-label="密度"><s-radio-group-item v-for="label in ['默认', '舒适', '紧凑']" :key="label" :value="label" :label="label" /></s-radio-group>
          </div>
          <s-separator /><div class="show-between show-wrap"><s-switch :default-value="true" label="飞行模式" /><s-switch label="勿扰" /></div>
        </div>
      </s-card>

      <s-card title="Tabs">
        <s-tabs default-value="account" aria-label="账户设置">
          <s-tab-pane value="account" label="账户"><div class="show-stack">
            <s-field class="show-field" label="昵称"><s-input v-model="profile.name" /></s-field>
            <s-field class="show-field" label="用户名"><s-input v-model="profile.handle" /></s-field>
          </div></s-tab-pane>
          <s-tab-pane value="password" label="密码"><div class="show-stack">
            <s-field class="show-field" label="当前密码"><s-input type="password" autocomplete="off" /></s-field>
            <s-field class="show-field" label="新密码"><s-input type="password" autocomplete="new-password" /></s-field>
          </div></s-tab-pane>
          <s-tab-pane value="notifications" label="通知"><s-alert title="暂无新通知" description="你已处理完所有通知。"><template #icon><info aria-hidden="true" /></template></s-alert></s-tab-pane>
        </s-tabs>
      </s-card>

      <s-card title="Accordion">
        <s-accordion type="single" default-value="import" collapsible class="show-accordion">
          <s-accordion-item value="import" label="如何引入组件？">在应用入口引入样式，然后从组件分组导入所需的 Vue 组件。</s-accordion-item>
          <s-accordion-item value="theme" label="怎样预览主题？">使用页面底部的悬浮工具选择内置风格、配色或自定义参数。</s-accordion-item>
          <s-accordion-item value="api" label="在哪里查看 API？">从组件目录进入详情页，可以查看属性、事件、插槽和可运行的示例。</s-accordion-item>
        </s-accordion>
      </s-card>

      <s-card title="Alert">
        <div class="show-stack"><s-alert title="提示" description="在应用入口引入样式后，即可按需使用组件。"><template #icon><terminal aria-hidden="true" /></template></s-alert>
          <s-alert variant="destructive" title="出错了" description="你的会话已过期，请重新登录。"><template #icon><circle-alert aria-hidden="true" /></template></s-alert></div>
      </s-card>

      <s-card title="Progress · Slider">
        <div ref="progressDemo" class="show-stack">
          <div class="show-between"><span>上传中…</span><span class="show-caption">{{ progress }}%</span></div>
          <s-progress :model-value="progress" aria-label="上传进度" />
          <div class="show-between"><span>音量</span><output>{{ volume[0] }}</output></div>
          <s-slider v-model="volume" :min="0" :max="100" aria-label="音量" />
          <div class="show-between"><span>温度</span><output>{{ temperature[0].toFixed(1) }}</output></div>
          <s-slider v-model="temperature" :min="0" :max="2" :step=".1" aria-label="温度" />
        </div>
      </s-card>

      <s-card title="Toggle · Toggle Group">
        <div class="show-stack show-start">
          <s-toggle-group type="multiple" :default-value="['bold']" :spacing="1" aria-label="文字格式">
            <s-toggle-group-item v-for="format in formats" :key="format.value" :value="format.value" :aria-label="format.label"><component :is="format.icon" aria-hidden="true" /></s-toggle-group-item>
          </s-toggle-group>
          <s-toggle-group type="single" variant="outline" default-value="周" aria-label="时间范围"><s-toggle-group-item v-for="unit in ['日', '周', '月', '年']" :key="unit" :value="unit" :label="unit" /></s-toggle-group>
          <div class="show-row"><s-toggle variant="outline"><heart aria-hidden="true" />喜欢</s-toggle><s-toggle variant="outline" :default-value="true"><bell aria-hidden="true" />关注</s-toggle></div>
        </div>
      </s-card>

      <s-card title="Dialog · Dropdown · Tooltip · Toast">
        <div class="show-row show-wrap">
          <s-dialog v-model:open="dialogOpen" title="编辑资料" description="修改示例账户资料，完成后点击保存。">
            <template #trigger><s-button variant="outline" @click="draft = { ...profile }">编辑资料</s-button></template>
            <form :id="id + '-profile'" class="show-profile-form" @submit.prevent="saveProfile">
              <s-field label="姓名"><s-input v-model="draft.name" required /></s-field>
              <s-field label="用户名"><s-input v-model="draft.handle" required /></s-field>
            </form>
            <template #footer="{ close }"><s-button variant="outline" @click="close()">取消</s-button><s-button type="submit" :form="id + '-profile'">保存修改</s-button></template>
          </s-dialog>
          <s-dropdown-menu :content-props="{ align: 'start' }">
            <template #trigger><s-button variant="outline">账户<chevron-down aria-hidden="true" /></s-button></template>
            <s-menu-group value="account" label="我的账户">
              <s-menu-item value="profile" label="个人资料" @select="toast(profile.name, { description: profile.handle })" />
              <s-menu-item value="billing" label="账单" @select="toast('示例账单', { description: '本月账单已结清。' })" />
              <s-menu-item value="settings" label="设置" @select="toast('账户设置示例')" />
              <s-menu-item value="separator" type="separator" /><s-menu-item value="exit" label="退出登录" variant="destructive" @select="toast('已退出示例账户')" />
            </s-menu-group>
          </s-dropdown-menu>
          <s-tooltip :delay-duration="180" content="这是一个 Tooltip"><template #trigger><s-button variant="outline">悬停我</s-button></template></s-tooltip>
          <s-button @click="toast.success('已保存更改', { description: '这是一条 Toast 通知。' })">显示 Toast</s-button>
        </div>
      </s-card>

      <s-card title="Skeleton · Breadcrumb · Pagination">
        <div class="show-stack">
          <div class="show-row"><s-skeleton class="show-skeleton-avatar" /><div class="show-skeleton-lines"><s-skeleton /><s-skeleton /></div></div>
          <s-breadcrumb aria-label="示例面包屑" :items="breadcrumbs" />
          <s-pagination :default-page="2" :items-per-page="1" :total="10" :sibling-count="0" show-edges aria-label="示例翻页">
            <template #prev><chevron-left aria-hidden="true" /><span>上一页</span></template>
            <template #next><span>下一页</span><chevron-right aria-hidden="true" /></template>
          </s-pagination>
        </div>
      </s-card>

      <payments-table />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, useId, useTemplateRef, watch } from 'vue'
import { useElementVisibility, useIntervalFn, usePreferredReducedMotion } from '@vueuse/core'
import { withBase } from 'vitepress'
import { Bell, Bold, Check, ChevronDown, ChevronLeft, ChevronRight, CircleAlert, Heart, Info, Italic, Mail, Search, Terminal, Underline } from '@lucide/vue'
import { SAccordion, SAccordionItem } from '@icecreamqaq/shadcn/accordion'
import { SAlert } from '@icecreamqaq/shadcn/alert'
import { SAvatar } from '@icecreamqaq/shadcn/avatar'
import { SBadge } from '@icecreamqaq/shadcn/badge'
import { SBreadcrumb } from '@icecreamqaq/shadcn/breadcrumb'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCard } from '@icecreamqaq/shadcn/card'
import { SCheckbox } from '@icecreamqaq/shadcn/checkbox'
import { SDialog } from '@icecreamqaq/shadcn/dialog'
import { SDropdownMenu, SMenuGroup, SMenuItem } from '@icecreamqaq/shadcn/dropdown-menu'
import { SInput } from '@icecreamqaq/shadcn/input'
import { SInputOtp } from '@icecreamqaq/shadcn/input-otp'
import { SKbd } from '@icecreamqaq/shadcn/kbd'
import { SField } from '@icecreamqaq/shadcn/field'
import { SSpinner } from '@icecreamqaq/shadcn/spinner'
import { SPagination } from '@icecreamqaq/shadcn/pagination'
import { SProgress } from '@icecreamqaq/shadcn/progress'
import { SRadioGroup, SRadioGroupItem } from '@icecreamqaq/shadcn/radio-group'
import { SSeparator } from '@icecreamqaq/shadcn/separator'
import { SSkeleton } from '@icecreamqaq/shadcn/skeleton'
import { SSlider } from '@icecreamqaq/shadcn/slider'
import { toast } from '@icecreamqaq/shadcn/sonner'
import { SSwitch } from '@icecreamqaq/shadcn/switch'
import { STabs, STabPane } from '@icecreamqaq/shadcn/tabs'
import { SToggle } from '@icecreamqaq/shadcn/toggle'
import { SToggleGroup, SToggleGroupItem } from '@icecreamqaq/shadcn/toggle-group'
import { STooltip } from '@icecreamqaq/shadcn/tooltip'
import PaymentsTable from './PaymentsTable.vue'

const id = useId()
const buttonRows = [['default', 'secondary', 'outline'], ['ghost', 'destructive', 'link']] as const
const favorite = ref(false)
const avatars = [['OM', 'coral'], ['JL', 'blue'], ['IN', 'green'], ['WK', 'violet'], ['+8', 'slate']]
const profile = ref({ name: 'Pedro Duarte', handle: '@peduarte' })
const draft = ref({ ...profile.value })
const dialogOpen = ref(false)
function saveProfile() {
  profile.value = { ...draft.value }
  dialogOpen.value = false
  toast.success('资料已更新')
}
const formats = [{ value: 'bold', label: '加粗', icon: Bold }, { value: 'italic', label: '斜体', icon: Italic }, { value: 'underline', label: '下划线', icon: Underline }]
const volume = ref([60])
const temperature = ref([0.7])
const progress = ref(38)
const visible = useElementVisibility(useTemplateRef<HTMLElement>('progressDemo'))
const motion = usePreferredReducedMotion()
const { pause, resume } = useIntervalFn(() => { progress.value = progress.value === 100 ? 0 : Math.min(100, progress.value + 8) }, 900, { immediate: false })
watch([visible, motion], ([inView, preference]) => { if (inView && preference !== 'reduce') resume(); else pause() }, { immediate: true })
const breadcrumbs = [
  { value: 'home', label: '首页', href: withBase('/') }, { value: 'components', label: '组件', href: withBase('/components/') }, { value: 'current', label: 'Breadcrumb' },
]
</script>

<style scoped>
.show-profile-form { display: grid; gap: 1rem; }
</style>
