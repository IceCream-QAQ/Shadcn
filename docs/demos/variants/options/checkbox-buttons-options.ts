import { defineComponent } from "vue"
import { SCheckboxGroup } from "@icecreamqaq/shadcn/checkbox-group"

export default defineComponent({
  components: { SCheckboxGroup },
  data() {
    return { days: ["周一", "周三"], workdays: ["周一", "周二", "周三", "周四", "周五"].map(value => ({ value, label: value })) }
  },
})
