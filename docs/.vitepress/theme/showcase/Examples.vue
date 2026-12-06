<template>
  <section id="examples" aria-labelledby="examples-title">
    <div class="show-section-heading">
      <div><h2 id="examples-title">Examples</h2><p>从创建账户到管理团队，在这些场景中试用组件组合。</p></div>
      <s-button variant="outline" size="sm" @click="toast.success('这是一条示例通知', { description: '通知会跟随当前文档主题。' })"><bell aria-hidden="true" />发个通知</s-button>
    </div>

    <show-masonry>
      <s-card title="创建账户" description="使用邮箱或以下方式体验注册表单。">
        <form :id="id + '-signup'" class="show-stack" @submit.prevent="createAccount">
          <div class="show-grid-two">
            <s-button type="button" variant="outline" @click="toast('已选择 GitHub 登录示例')">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>GitHub
            </s-button>
            <s-button type="button" variant="outline" @click="toast('已选择 Google 登录示例')"><span class="show-google" aria-hidden="true">G</span>Google</s-button>
          </div>
          <div class="show-or"><s-separator /><span>或使用邮箱继续</span><s-separator /></div>
          <s-field class="show-field" label="邮箱"><s-input type="email" required placeholder="m@example.com" autocomplete="off" /></s-field>
          <s-field class="show-field" label="密码"><s-input type="password" required default-value="example123" autocomplete="new-password" /></s-field>
        </form>
        <template #footer><s-button class="show-full" type="submit" :form="id + '-signup'" :disabled="creating"><s-spinner v-if="creating" class="show-spin" aria-hidden="true" />{{ creating ? '创建中…' : '创建账户' }}</s-button></template>
      </s-card>

      <s-card class="show-revenue">
        <template #header>
          <div class="show-between"><span class="show-muted">总收入</span><s-badge variant="outline"><trending-up aria-hidden="true" />+20.1%</s-badge></div>
          <h3>¥ 45,231.89</h3>
        </template>
        <revenue-chart />
        <template #footer><div class="show-between show-caption show-full"><span>较上月增长</span><span>近 30 天</span></div></template>
      </s-card>

      <s-card title="团队成员" description="管理团队成员的协作权限。">
        <div class="show-stack">
          <show-person v-for="member in team" :key="member.email" :name="member.name" :email="member.email" :tone="member.tone">
            <s-select v-model="member.role" size="sm" :options="options(['所有者', '管理员', '成员', '访客'])" :aria-label="member.name + ' 的角色'" />
          </show-person>
        </div>
      </s-card>

      <s-card title="付款方式" description="在示例账户中添加付款方式。">
        <form :id="id + '-payment'" class="show-stack" autocomplete="off" @submit.prevent="toast.success('已保存示例付款方式', { description: payment })">
          <s-radio-group v-model="payment" class="show-pay-methods" orientation="horizontal" aria-label="付款方式">
            <s-radio-group-item v-for="method in paymentMethods" :key="method.label" :value="method.label"><component :is="method.icon" aria-hidden="true" />{{ method.label }}</s-radio-group-item>
          </s-radio-group>
          <template v-if="payment === '银行卡'">
            <s-field class="show-field" label="持卡人"><s-input placeholder="姓名" /></s-field>
            <s-field class="show-field" label="卡号"><s-input default-value="4242 4242 4242 4242" inputmode="numeric"><template #prefix><credit-card aria-hidden="true" /></template></s-input></s-field>
            <div class="show-grid-three">
              <s-field class="show-field" label="月份"><s-select placeholder="月" :options="months" /></s-field>
              <s-field class="show-field" label="年份"><s-select placeholder="年" :options="years" /></s-field>
              <s-field class="show-field" label="CVC"><s-input inputmode="numeric" maxlength="4" placeholder="CVC" /></s-field>
            </div>
          </template>
          <p v-else class="show-muted">使用 {{ payment }} 完成本次付款演示。</p>
        </form>
        <template #footer><s-button type="submit" :form="id + '-payment'" class="show-full">继续</s-button></template>
      </s-card>

      <s-card title="预约日期" :description="rangeText" class="show-calendar">
        <template #actions><s-button variant="ghost" size="icon-sm" aria-label="清除预约日期" @click="range = { start: undefined, end: undefined }"><x aria-hidden="true" /></s-button></template>
        <s-range-calendar v-model="range" v-model:placeholder="calendarMonth" locale="zh-CN" weekday-format="narrow" fixed-weeks calendar-label="预约日期" />
      </s-card>

      <traffic-card />

      <s-card title="通知设置" description="管理你接收通知的方式。">
        <div class="show-preferences">
          <s-switch v-for="pref in preferences" :key="pref.key" v-model="pref.enabled" :disabled="pref.locked" :aria-label="pref.name">
            <template #left-label><strong>{{ pref.name }}</strong><small>{{ pref.detail }}</small></template>
          </s-switch>
        </div>
        <template #footer><s-button class="show-full" variant="outline" @click="toast.success('通知偏好已保存')">保存偏好</s-button></template>
      </s-card>

      <s-card>
        <template #header><show-person name="Sofia Davis" email="m@example.com" tone="violet"><s-button variant="outline" size="icon-sm" aria-label="撰写新消息" @click="focusChat"><plus aria-hidden="true" /></s-button></show-person></template>
        <s-message-scroller class="show-chat" auto-scroll :viewport-props="{ 'aria-label': '对话滚动区' }" :content-props="{ 'aria-label': '示例对话' }">
          <s-bubble v-for="(message, i) in messages" :key="i" :align="message.outgoing ? 'end' : 'start'" :variant="message.outgoing ? 'default' : 'muted'">
            {{ message.text }}
          </s-bubble>
        </s-message-scroller>
        <template #footer><form ref="chatForm" class="show-row show-full" @submit.prevent="sendMessage"><s-input v-model="draft" class="show-grow" aria-label="聊天消息" placeholder="输入消息…" autocomplete="off" /><s-button type="submit" size="icon" aria-label="发送消息"><send aria-hidden="true" /></s-button></form></template>
      </s-card>

      <activity-card />

      <s-card title="分享文档" description="复制组件文档链接，或调整示例成员的权限。">
        <div class="show-stack">
          <div class="show-row"><s-input class="show-grow" :model-value="shareLink" readonly aria-label="分享链接" /><s-button variant="secondary" @click="copy(shareLink)">{{ copied ? '已复制' : '复制' }}</s-button></div>
          <s-separator /><strong class="show-label">有权限的人</strong>
          <show-person v-for="person in sharedWith" :key="person.email" :name="person.name" :email="person.email" :tone="person.tone">
            <s-select v-model="person.access" size="sm" :options="options(['可编辑', '可查看'])" :aria-label="person.name + ' 的文档权限'" />
          </show-person>
        </div>
      </s-card>

      <s-card title="反馈问题" description="你遇到了什么问题？">
        <s-form :id="id + '-issue'" class="show-stack" :default-value="initialIssue" :on-submit="submitIssue">
          <div class="show-grid-two">
            <s-form-field name="module" label="模块">
              <template #control="{ componentField }"><s-select v-bind="componentField" :options="options(['团队', '账单', '账户', '部署', '支持'])" /></template>
            </s-form-field>
            <s-form-field name="severity" label="严重程度">
              <template #control="{ componentField }"><s-select v-bind="componentField" :options="options(['一级', '二级', '三级', '四级'])" /></template>
            </s-form-field>
          </div>
          <s-form-field name="title" label="标题" :rules="requireTitle" required placeholder="我需要帮助…" />
          <s-form-field name="description" label="描述" :as="STextarea" placeholder="请详细描述你遇到的问题。" />
        </s-form>
        <template #footer>
          <div class="show-between show-full">
            <s-button type="reset" variant="ghost" :form="id + '-issue'">取消</s-button>
            <s-button type="submit" :form="id + '-issue'">提交</s-button>
          </div>
        </template>
      </s-card>

      <s-card title="升级套餐" description="选择适合团队的示例套餐。">
        <div class="show-stack">
          <s-radio-group v-model="plan" orientation="vertical" class="show-plans" aria-label="套餐">
            <s-radio-group-item v-for="item in plans" :key="item.name" :value="item.name">
              <span class="show-between"><b>{{ item.name }} <s-badge v-if="item.name === '专业版'">推荐</s-badge></b><b>{{ item.price }}</b></span>
              <small>{{ item.detail }}</small>
            </s-radio-group-item>
          </s-radio-group>
          <s-checkbox v-model="terms" label="我同意服务条款" />
        </div>
        <template #footer>
          <s-alert-dialog :title="'确认选择' + plan + '？'" description="此操作只更新当前页面的示例套餐。" confirm-label="确认" @confirm="toast.success('已选择' + plan)">
            <template #trigger><s-button class="show-full" :disabled="terms !== true">升级</s-button></template>
          </s-alert-dialog>
        </template>
      </s-card>
    </show-masonry>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, shallowRef, useId, useTemplateRef } from 'vue'
import { useClipboard, useTimeoutFn } from '@vueuse/core'
import { CalendarDate, getLocalTimeZone, today, type DateValue } from '@internationalized/date'
import type { DateRange } from 'reka-ui'
import type { SubmissionHandler } from 'vee-validate'
import { Apple, Bell, CreditCard, Plus, Send, TrendingUp, Wallet, X } from '@lucide/vue'
import { SAlertDialog } from '@icecreamqaq/shadcn/alert-dialog'
import { SBubble } from '@icecreamqaq/shadcn/bubble'
import { SBadge } from '@icecreamqaq/shadcn/badge'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCard } from '@icecreamqaq/shadcn/card'
import { SCheckbox } from '@icecreamqaq/shadcn/checkbox'
import { SInput } from '@icecreamqaq/shadcn/input'
import { SField } from '@icecreamqaq/shadcn/field'
import { SForm, SFormField } from '@icecreamqaq/shadcn/form'
import { SMessageScroller } from '@icecreamqaq/shadcn/message-scroller'
import { SSpinner } from '@icecreamqaq/shadcn/spinner'
import { SRadioGroup, SRadioGroupItem } from '@icecreamqaq/shadcn/radio-group'
import { SRangeCalendar } from '@icecreamqaq/shadcn/range-calendar'
import { SSelect } from '@icecreamqaq/shadcn/select'
import { SSeparator } from '@icecreamqaq/shadcn/separator'
import { toast } from '@icecreamqaq/shadcn/sonner'
import { SSwitch } from '@icecreamqaq/shadcn/switch'
import { STextarea } from '@icecreamqaq/shadcn/textarea'
import ActivityCard from './ActivityCard.vue'
import RevenueChart from './RevenueChart.vue'
import TrafficCard from './TrafficCard.vue'
import ShowMasonry from './Masonry.vue'
import ShowPerson from './Person.vue'
import { homepage } from '../../../../package.json'

const id = useId()
const options = (values: readonly string[]) => values.map(value => ({ value, label: value }))
const creating = ref(false)
const { start: finishAccount } = useTimeoutFn(() => {
  creating.value = false
  toast.success('示例账户已创建')
}, 650, { immediate: false })
function createAccount() {
  if (creating.value) return
  creating.value = true
  finishAccount()
}

const team = ref([
  { name: 'Sofia Davis', email: 'm@example.com', tone: 'coral', role: '所有者' },
  { name: 'Jackson Lee', email: 'p@example.com', tone: 'blue', role: '成员' },
  { name: 'Isabella Nguyen', email: 'i@example.com', tone: 'green', role: '成员' },
  { name: 'William Kim', email: 'w@example.com', tone: 'amber', role: '访客' },
])
const paymentMethods = [{ label: '银行卡', icon: CreditCard }, { label: '支付宝', icon: Wallet }, { label: 'Apple', icon: Apple }]
const payment = ref('银行卡')
const months = options(Array.from({ length: 12 }, (_, i) => (i + 1) + ' 月'))
const calendarMonth = shallowRef<DateValue>(new CalendarDate(2026, 12, 1))
const range = shallowRef<DateRange>({ start: calendarMonth.value, end: calendarMonth.value.add({ days: 4 }) })
const startYear = ref(calendarMonth.value.year)
const years = computed(() => options(Array.from({ length: 5 }, (_, i) => String(startYear.value + i))))
onMounted(() => {
  const start = today(getLocalTimeZone())
  calendarMonth.value = start
  range.value = { start, end: start.add({ days: 4 }) }
  startYear.value = start.year
})
const displayDate = (date: DateValue) => date.month + ' 月 ' + date.day + ' 日'
const rangeText = computed(() => range.value?.start && range.value.end
  ? displayDate(range.value.start) + ' — ' + displayDate(range.value.end) : '点选两个日期以选择区间')
const preferences = ref([
  { key: 'digest', name: '邮件摘要', detail: '每周一封，汇总你关注的动态。', enabled: true, locked: false },
  { key: 'updates', name: '产品更新', detail: '接收新功能与改进的消息。', enabled: false, locked: false },
  { key: 'security', name: '安全提醒', detail: '登录异常时立即通知你。', enabled: true, locked: true },
])
const messages = ref([
  { text: '嗨，最近怎么样？', outgoing: false }, { text: '挺好的！在试 shadcn 的组件。', outgoing: true },
  { text: '试过日期范围选择了吗？', outgoing: false }, { text: '试过了，正好用来安排下周的评审。', outgoing: true },
])
const draft = ref('')
const chatForm = useTemplateRef<HTMLFormElement>('chatForm')
function focusChat() { chatForm.value?.querySelector('input')?.focus() }
const { start: reply } = useTimeoutFn(() => {
  messages.value.push({ text: '收到，我们在示例里继续讨论。', outgoing: false })
}, 650, { immediate: false })
function sendMessage() {
  const text = draft.value.trim()
  if (!text) return
  messages.value.push({ text, outgoing: true })
  draft.value = ''
  reply()
}
const shareLink = new URL('/guide/getting-started.html', homepage).href
const { copy, copied } = useClipboard({ legacy: true })
const sharedWith = ref([
  { name: 'Olivia Martin', email: 'olivia@example.com', tone: 'coral', access: '可编辑' },
  { name: 'Isabella Nguyen', email: 'b@example.com', tone: 'blue', access: '可查看' },
])
const initialIssue = { module: '账单', severity: '二级', title: '', description: '' }
const requireTitle = (value: unknown) => Boolean(value) || '请填写标题。'
const submitIssue: SubmissionHandler = (values, { resetForm }) => {
  toast.success('示例反馈已提交', { description: values.title })
  resetForm()
}
const plans = [
  { name: '入门版', price: '¥0', detail: '适合个人项目，3 个站点。' },
  { name: '专业版', price: '¥99/月', detail: '无限站点、优先支持与分析报表。' },
  { name: '企业版', price: '定制', detail: 'SSO、审计日志与专属客户经理。' },
]
const plan = ref('专业版')
const terms = ref<boolean | 'indeterminate'>(true)
</script>
