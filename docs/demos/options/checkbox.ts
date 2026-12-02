import { defineComponent } from "vue"
import { SCheckbox } from "@icecreamqaq/shadcn/checkbox"

export default defineComponent({
  components: { SCheckbox },
  data(): { subscribed: boolean | "indeterminate" } {
    return { subscribed: true }
  },
})
