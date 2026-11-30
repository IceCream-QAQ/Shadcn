import { defineComponent } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import { SForm, SFormField } from "@icecreamqaq/shadcn/form"
import { SInput } from "@icecreamqaq/shadcn/input"

export default defineComponent({
  components: { SButton, SForm, SFormField, SInput },
  data() {
    return { saved: "" }
  },
  methods: {
    validateName(value: unknown) {
      return (typeof value === "string" && value.trim().length >= 2) || "名称至少需要两个字符。"
    },
  },
})
