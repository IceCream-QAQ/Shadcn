import { defineComponent } from "vue"
import { SRadioGroup, SRadioGroupItem } from "@icecreamqaq/shadcn/radio-group"

export default defineComponent({
  components: { SRadioGroup, SRadioGroupItem },
  data() {
    return {
      frequency: "weekly",
      options: [
        { value: "daily", label: "每日摘要" },
        { value: "weekly", label: "每周摘要" },
      ],
    }
  },
})
