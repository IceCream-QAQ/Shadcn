import { defineComponent, shallowReactive } from 'vue'
import { SDateRangePicker, type DatePickerRange } from '@icecreamqaq/shadcn/date-picker'

export default defineComponent({
  components: { SDateRangePicker },
  data: () => shallowReactive<{ period: DatePickerRange | null }>({ period: null }),
})
