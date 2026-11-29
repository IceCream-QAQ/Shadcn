import { defineComponent, shallowReactive } from "vue"
import { getLocalTimeZone, today } from "@internationalized/date"
import type { DateRange } from "reka-ui"
import { SRangeCalendar } from "@icecreamqaq/shadcn/range-calendar"

export default defineComponent({
  components: { SRangeCalendar },
  data() {
    const start = today(getLocalTimeZone())
    return shallowReactive<{ range: DateRange }>({
      range: { start, end: start.add({ days: 3 }) },
    })
  },
})
