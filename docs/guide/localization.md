# 语言与地区

组件默认使用简体中文，按需导入和全局注册遵循相同规则。包根入口和 `@icecreamqaq/shadcn/config-provider` 都导出简体中文包 `zhCN`、英文包 `enUS` 和 `SConfigProvider`。

## 切换整个应用

把语言保存在响应式值中，传给插件。修改它会更新已经挂载的组件，包括打开的弹层。

```ts
import { createApp, shallowRef } from 'vue'
import ShadcnVue from '@icecreamqaq/shadcn/plugin'
import { enUS, zhCN, type LocaleValue } from '@icecreamqaq/shadcn/config-provider'
import App from './App.vue'

const locale = shallowRef<LocaleValue>(zhCN)
createApp(App).use(ShadcnVue, { locale }).mount('#app')

// 在用户的语言设置变更时执行。
locale.value = enUS
```

也可以传返回地区代码的函数，例如 `{ locale: () => settings.language }`。SSR 应在应用工厂内为每次请求创建语言状态，让客户端以同一初值水合。

## 局部配置与优先级

按需导入时可在应用根部放置 `SConfigProvider`，也可在局部嵌套。语言按组件的 `locale`、最近的配置、插件配置、默认简体中文的顺序取值。日期和数字格式使用实际的地区代码，例如 `en-GB` 使用英国地区格式和英文文案。内置文案按 `zh` 和 `en` 匹配，其他地区代码使用对应的国际化格式并回退到简体中文文案。

```vue
<template>
  <s-config-provider :locale="language">
    <s-date-range-picker />
    <s-number-field :default-value="30" :format-options="{ style: 'unit', unit: 'second', unitDisplay: 'long' }" />
    <s-date-picker locale="en-GB" placeholder="Select billing date" />
  </s-config-provider>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { SConfigProvider, SDatePicker, SDateRangePicker, SNumberField } from '@icecreamqaq/shadcn'
const language = ref('zh-CN')
</script>
```

传入的 `placeholder`、`confirm-label`、`aria-label`、各组件的文案插槽及格式化回调优先使用。选项、表格记录、文件名和校验规则返回的错误文字由调用方管理。默认插槽提供实际地区代码 `locale`，可绑定到业务容器的 `lang` 属性。通过 `useDialog()` 调用的弹窗继承调用组件的语言，普通函数使用的弹窗服务继承宿主语言，单次调用也可指定 `locale`。

## 自定义语言包与缺失回退

自定义语言包只需提供 `name` 和已有的译文。`messages` 管理组件文案，`reka` 管理底层控件的可访问名称和播报。两组都可以省略。组件会用简体中文逐项补齐缺失、`null` 或 `undefined` 的条目，包括带参数的文案函数。显式传入的空字符串会保留。

```ts
import type { LocalePackInput } from '@icecreamqaq/shadcn'

const french: LocalePackInput = {
  name: 'fr-FR',
  messages: { confirm: 'Confirmer' },
  reka: { paginationNext: 'Page suivante' },
}
```

将 `french` 传给插件、`<s-config-provider :locale="french">` 或支持 `locale` 的组件后，确认按钮显示“Confirmer”，取消按钮回退为“取消”。日期和数字仍按 `fr-FR` 格式化。

传入地区代码 `'en-US'` 会选择英文词典。传入自定义对象 `{ name: 'en-US', messages: { confirm: 'OK' } }` 时，其余条目仍回退到简体中文。若只想改动少量英文文案，可用 `{ ...enUS, messages: { ...enUS.messages, confirm: 'OK' } }` 保留其余英文译文。

`LocalePackInput` 表示允许缺少条目的输入，`LocalePack` 保留完整词典的类型。[交互示例](/components/config-provider)
