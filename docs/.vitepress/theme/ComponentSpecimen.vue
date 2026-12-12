<template>
  <div class="spec" :class="'spec-' + slug">
    <template v-if="slug === 'config-provider'"><div class="mini-segment"><span class="selected">简体中文</span><span>English</span></div></template>
    <template v-else-if="slug === 'button'">
      <s-button as="span">Button</s-button>
      <s-button as="span" variant="outline">Button</s-button>
      <mouse-pointer-2 class="sample-cursor" />
    </template>
    <template v-else-if="slug === 'input'">
      <span class="mini-input" data-sv-ui data-slot="input"><search-icon /><i class="text-caret" />搜索</span>
    </template>
    <template v-else-if="['select', 'native-select', 'combobox', 'date-picker'].includes(slug)">
      <div class="mini-column pick-field">
        <span class="mini-input" data-sv-ui :data-slot="slug === 'native-select' ? 'native-select' : 'select-trigger'" data-size="sm">
          <calendar-days v-if="slug === 'date-picker'" /><search-icon v-if="slug === 'combobox'" />
          {{ slug === 'date-picker' ? '2026 / 04 / 16' : 'Option A' }}<chevron-down class="push" />
        </span>
        <div v-if="slug === 'select' || slug === 'combobox'" class="mini-surface pick-list"><span>Option A <check /></span><span>Option B</span></div>
      </div>
    </template>
    <template v-else-if="slug === 'switch'">
      <s-switch as="span" :model-value="true" /><s-switch as="span" :model-value="false" />
    </template>
    <template v-else-if="slug === 'checkbox-group'">
      <div class="mini-segment"><span v-for="day in ['周一', '周二', '周三']" :key="day" :class="{ solid: day !== '周二' }">{{ day }}</span></div>
    </template>
    <template v-else-if="slug === 'checkbox' || slug === 'radio-group'">
      <div class="mini-column choice-list">
        <span v-for="(label, i) in ['Option A', 'Option B']" :key="label">
          <s-checkbox v-if="slug === 'checkbox'" as="span" :model-value="!i" />
          <i v-else class="choice round" :class="{ checked: !i }" />{{ label }}
        </span>
      </div>
    </template>
    <template v-else-if="slug === 'slider'"><div class="mini-track"><i /><span /></div></template>
    <template v-else-if="slug === 'progress'"><div class="progress-sample"><s-progress :model-value="62" /></div></template>
    <template v-else-if="slug === 'textarea'"><div class="mini-surface text-area" data-sv-ui data-slot="textarea"><i class="line long" /><i class="line short" /><i class="resize-corner" /></div></template>
    <template v-else-if="slug === 'button-group'">
      <s-button-group>
        <s-button v-for="action in ['缩小', '重置', '放大']" :key="action" as="span" size="xs" variant="outline">{{ action }}</s-button>
      </s-button-group>
    </template>
    <template v-else-if="slug === 'toggle-group'">
      <div class="mini-segment"><span v-for="(icon, index) in [Bold, Italic, Underline]" :key="index" :class="{ solid: index === 0 }"><component :is="icon" /></span></div>
    </template>
    <template v-else-if="slug === 'form' || slug === 'field' || slug === 'label'">
      <div class="mini-column sample-field"><b>{{ slug === 'form' ? 'Email' : 'Label' }}</b><span class="mini-input" data-sv-ui data-slot="input"><i class="line short" /></span><span v-if="slug === 'form'" class="tiny-submit" /></div>
    </template>
    <template v-else-if="slug === 'input-otp' || slug === 'pin-input'">
      <div class="mini-pin" :class="{ separated: slug === 'pin-input' }"><span v-for="(n, i) in ['2', '8', '4', '']" :key="i">{{ n }}<i v-if="!n" class="text-caret" /></span></div>
    </template>
    <template v-else-if="slug === 'number-field'"><div class="mini-segment number-field"><span><minus /></span><span>12</span><span><plus /></span></div></template>
    <template v-else-if="slug === 'tags-input'"><div class="mini-input"><b class="tag">Vue <x-icon /></b><b class="tag">UI <x-icon /></b><i class="text-caret" /></div></template>
    <template v-else-if="slug === 'toggle'"><s-toggle as="span" :model-value="true"><bold /></s-toggle><s-toggle as="span"><italic /></s-toggle></template>
    <template v-else-if="slug === 'calendar' || slug === 'range-calendar'">
      <div class="mini-surface mini-calendar"><span><chevron-left /><b>April</b><chevron-right /></span><div class="days"><i v-for="n in 14" :key="n" :class="{ today: n === 7 || slug === 'range-calendar' && n === 4, between: slug === 'range-calendar' && n > 4 && n < 7 }">{{ n }}</i></div></div>
    </template>
    <template v-else-if="slug === 'chart'">
      <div class="bars">
        <i v-for="(height, index) in [32, 59, 47, 87, 66, 100, 80]" :key="index"
          :style="{ height: height + '%', backgroundColor: `var(--sv-chart-${index % 5 + 1})` }" />
      </div>
    </template>
    <template v-else-if="slug === 'table' || slug === 'data-table'"><div class="mini-surface mini-table"><div v-for="n in 3" :key="n"><b v-if="slug === 'data-table'" class="table-check" /><i class="line" /><i class="line" /><i class="line" /></div></div></template>
    <template v-else-if="slug === 'breadcrumb'"><div class="mini-crumb"><house /><chevron-right />Docs<chevron-right /><b>UI</b></div></template>
    <template v-else-if="['menu', 'context-menu', 'dropdown-menu', 'command', 'menubar', 'navigation-menu'].includes(slug)">
      <div v-if="slug === 'menubar' || slug === 'navigation-menu'" class="mini-surface horizontal-menu"><b>File</b><span>Edit</span><span>View</span><chevron-down v-if="slug === 'navigation-menu'" /></div>
      <div v-else class="mini-surface mini-menu"><div v-if="slug === 'command'"><search-icon /><span>Search…</span></div><div :class="{ selected: slug !== 'command' }"><files /><i class="line" /><chevron-right v-if="slug === 'menu'" /></div><div><settings-2 /><i class="line short" /></div></div>
      <mouse-pointer-2 v-if="slug === 'context-menu'" class="sample-cursor" />
    </template>
    <template v-else-if="slug === 'pagination'"><div class="pages"><chevron-left /><b>1</b><i>2</i><i>3</i><chevron-right /></div></template>
    <template v-else-if="slug === 'sidebar' || slug === 'resizable' || slug === 'sheet' || slug === 'drawer'">
      <div class="mini-surface mini-window" :class="slug"><div><i class="line" /><i class="line" /><i class="line short" /></div><span /></div>
    </template>
    <template v-else-if="slug === 'stepper' || slug === 'trace'"><div class="mini-steps" :class="{ vertical: slug === 'trace' }"><i><check /></i><b /><i /><b /><i /></div></template>
    <template v-else-if="slug === 'tabs'"><div class="mini-column"><div class="mini-segment tab"><span class="selected">Tab A</span><span>Tab B</span></div><i class="line long" /></div></template>
    <template v-else-if="['alert', 'sonner', 'toast'].includes(slug)">
      <div class="mini-surface mini-alert" :class="{ stacked: slug === 'toast' }"><component :is="slug === 'alert' ? Info : CircleCheck" /><span><i class="line long" /><i class="line short" /></span></div>
    </template>
    <template v-else-if="slug === 'dialog' || slug === 'alert-dialog'">
      <div class="mini-surface mini-dialog" data-sv-ui :data-slot="slug + '-content'">
        <span><b>{{ slug === 'dialog' ? 'Dialog' : 'Confirm' }}</b><x-icon /></span>
        <i class="line long" /><div><i /><i /></div>
      </div>
    </template>
    <template v-else-if="['popover', 'hover-card', 'tooltip'].includes(slug)">
      <div class="mini-column mini-pop">
        <span class="pop-label" data-sv-ui :data-slot="slug + '-content'">{{ slug === 'tooltip' ? 'Tooltip' : slug === 'popover' ? 'Popover' : 'Preview' }}</span>
        <span class="pop-anchor" />
      </div>
    </template>
    <template v-else-if="slug === 'accordion' || slug === 'collapsible'"><div class="mini-accordion"><div><i class="line long" /><chevron-up /></div><i class="line short" /><div v-if="slug === 'accordion'"><i class="line" /><chevron-down /></div></div></template>
    <template v-else-if="slug === 'aspect-ratio'"><div class="ratio-panel">16:9</div></template>
    <template v-else-if="slug === 'avatar'"><div class="mini-avatars"><i>JD</i><i>AL</i><i>MK</i></div></template>
    <template v-else-if="slug === 'badge'"><s-badge as="span">Badge</s-badge><s-badge as="span" variant="secondary">Label</s-badge></template>
    <template v-else-if="slug === 'card' || slug === 'item' || slug === 'empty'">
      <div class="mini-surface content-card" :class="slug" data-sv-ui :data-slot="slug" data-size="sm"><component :is="slug === 'empty' ? Inbox : slug === 'item' ? FileText : PanelsTopLeft" /><span><i class="line long" /><i class="line short" /></span></div>
    </template>
    <template v-else-if="slug === 'carousel'"><div class="mini-carousel"><i /><i /><i /></div></template>
    <template v-else-if="slug === 'kbd'"><s-kbd><command-icon /></s-kbd><s-kbd>K</s-kbd></template>
    <template v-else-if="slug === 'scroll-area' || slug === 'skeleton'"><div class="placeholder-lines" :class="slug"><i v-for="n in 4" :key="n" class="line" :class="{ short: n === 4 }" /></div></template>
    <template v-else-if="slug === 'separator'"><div class="mini-separator"><i class="line" /><b /><i class="line short" /></div></template>
    <template v-else-if="slug === 'spinner'"><loader-circle class="mini-spinner" /></template>
    <template v-else-if="slug === 'typography'"><strong class="type-sample">Aa</strong><span class="type-lines"><i class="line" /><i class="line short" /></span></template>
    <template v-else-if="slug === 'attachment'"><div class="mini-surface mini-attachment"><paperclip /><span>design.pdf</span></div></template>
    <template v-else-if="slug === 'upload'"><div class="mini-surface mini-attachment"><upload-icon /><span>选择文件</span></div></template>
    <template v-else-if="slug === 'image-viewer'"><chevron-left /><img :src="withBase('/examples/range-calendar.png')" width="82" height="76" alt="" /><chevron-right /></template>
    <template v-else-if="slug === 'tour'"><div class="mini-column mini-pop"><span class="pop-label">选择产品 · 1 / 2</span><span class="pop-anchor" /></div></template>
    <template v-else-if="slug === 'watermark'">
      <s-watermark text="评审稿" :tile-width="66" :tile-height="32"><div class="mini-surface text-area"><i class="line long" /><i class="line short" /></div></s-watermark>
    </template>
    <template v-else-if="['bubble', 'message', 'message-scroller'].includes(slug)"><div class="mini-chat"><i v-if="slug !== 'bubble'" /><span><i class="line" /></span><b v-if="slug === 'message-scroller'"><i class="line" /></b></div></template>
    <template v-else-if="slug === 'code-block'"><div class="mini-code"><span>&lt;template&gt;</span><b>&lt;s-button /&gt;</b><span>&lt;/template&gt;</span></div></template>
    <template v-else-if="slug === 'marker'"><div class="mini-marker"><i />今天<i /></div></template>
    <template v-else-if="slug === 'questionnaire'"><div class="mini-surface sample-question"><i class="line long" /><span><i class="choice round checked" /><i class="line" /></span><span><i class="choice round" /><i class="line short" /></span></div></template>
  </div>
</template>

<script setup lang="ts">
import { Bold, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, CircleCheck, Command as CommandIcon, Files, FileText, House, Inbox, Info, Italic, LoaderCircle, Minus, MousePointer2, PanelsTopLeft, Paperclip, Plus, Search as SearchIcon, Settings2, Underline, Upload as UploadIcon, X as XIcon } from '@lucide/vue'
import { SBadge } from '@icecreamqaq/shadcn/badge'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SButtonGroup } from '@icecreamqaq/shadcn/button-group'
import { SCheckbox } from '@icecreamqaq/shadcn/checkbox'
import { SKbd } from '@icecreamqaq/shadcn/kbd'
import { SProgress } from '@icecreamqaq/shadcn/progress'
import { SSwitch } from '@icecreamqaq/shadcn/switch'
import { SToggle } from '@icecreamqaq/shadcn/toggle'
import { SWatermark } from '@icecreamqaq/shadcn/watermark'
import { withBase } from 'vitepress'
defineProps<{ slug: string }>()
</script>

<style src="./specimen.css"></style>
