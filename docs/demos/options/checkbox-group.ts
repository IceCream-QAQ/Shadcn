import { defineComponent } from "vue"
import { SCheckbox } from "@icecreamqaq/shadcn/checkbox"
import { SCheckboxGroup } from "@icecreamqaq/shadcn/checkbox-group"

export default defineComponent({
  components: { SCheckbox, SCheckboxGroup },
  data() { return { channels: ["email"] } },
})
