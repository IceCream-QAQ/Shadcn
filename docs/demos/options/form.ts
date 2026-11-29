import { defineComponent } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import { SForm, SFormControl, SFormDescription, SFormField, SFormItem, SFormLabel, SFormMessage } from "@icecreamqaq/shadcn/form"
import { SInput } from "@icecreamqaq/shadcn/input"

export default defineComponent({
  components: { SButton, SForm, SFormControl, SFormDescription, SFormField, SFormItem, SFormLabel, SFormMessage, SInput },
  data() {
    return { saved: "" }
  },
  methods: {
    validateName(value: unknown) {
      return (typeof value === "string" && value.trim().length >= 2) || "名称至少需要两个字符。"
    },
  },
})
