import { defineComponent } from 'vue'
import { SConfigProvider } from '@icecreamqaq/shadcn/config-provider'
import { SDateRangePicker } from '@icecreamqaq/shadcn/date-picker'
import { SNumberField } from '@icecreamqaq/shadcn/number-field'
import { SPagination } from '@icecreamqaq/shadcn/pagination'

export default defineComponent({
  components: { SConfigProvider, SDateRangePicker, SNumberField, SPagination },
  data: () => ({ language: 'zh-CN' }),
})
