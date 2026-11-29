import { defineComponent, shallowReactive } from "vue"
import { getLocalTimeZone, today, type DateValue } from "@internationalized/date"
import { SDatePicker } from "@icecreamqaq/shadcn/date-picker"

export default defineComponent({
  components: { SDatePicker },
  data() {
    return shallowReactive<{ date?: DateValue, earliest: DateValue }>({
      date: undefined,
      earliest: today(getLocalTimeZone()),
    })
  },
})
