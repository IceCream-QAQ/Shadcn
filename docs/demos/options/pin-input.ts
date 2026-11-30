import { defineComponent } from "vue"
import { SPinInput } from "@icecreamqaq/shadcn/pin-input"

export default defineComponent({
  components: { SPinInput },
  data(): { digits: (number | undefined)[] } {
    return { digits: [] }
  },
})
