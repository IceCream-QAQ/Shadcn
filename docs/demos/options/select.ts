import { defineComponent } from "vue"
import { SSelect, SSelectContent, SSelectItem, SSelectTrigger, SSelectValue } from "@icecreamqaq/shadcn/select"

export default defineComponent({
  components: { SSelect, SSelectContent, SSelectItem, SSelectTrigger, SSelectValue },
  data() {
    return { visibility: "team" }
  },
})
