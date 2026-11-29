import { defineComponent, shallowReactive } from "vue"
import { getLocalTimeZone, today, type DateValue } from "@internationalized/date"
import { SCalendar } from "@icecreamqaq/shadcn/calendar"

export default defineComponent({
  components: { SCalendar },
  data() {
    return shallowReactive<{ date: DateValue }>({ date: today(getLocalTimeZone()) })
  },
})
