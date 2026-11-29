import { defineComponent, useId } from "vue"
import { SLabel } from "@icecreamqaq/shadcn/label"
import { SRadioGroup, SRadioGroupItem } from "@icecreamqaq/shadcn/radio-group"

export default defineComponent({
  components: { SLabel, SRadioGroup, SRadioGroupItem },
  setup() {
    return { id: useId() }
  },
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
