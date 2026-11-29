import { defineComponent } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import {
  SCombobox, SComboboxAnchor, SComboboxEmpty, SComboboxGroup, SComboboxInput,
  SComboboxItem, SComboboxItemIndicator, SComboboxList, SComboboxTrigger,
} from "@icecreamqaq/shadcn/combobox"

export default defineComponent({
  components: {
    SButton, SCombobox, SComboboxAnchor, SComboboxEmpty, SComboboxGroup, SComboboxInput,
    SComboboxItem, SComboboxItemIndicator, SComboboxList, SComboboxTrigger,
  },
  data() {
    return { cities: ["上海", "杭州", "成都", "厦门"], city: "" }
  },
})
