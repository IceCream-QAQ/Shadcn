import { defineComponent, useId } from "vue"
import { SLabel } from "@icecreamqaq/shadcn/label"
import {
  SNumberField, SNumberFieldContent, SNumberFieldDecrement, SNumberFieldIncrement, SNumberFieldInput,
} from "@icecreamqaq/shadcn/number-field"

export default defineComponent({
  components: { SLabel, SNumberField, SNumberFieldContent, SNumberFieldDecrement, SNumberFieldIncrement, SNumberFieldInput },
  setup() {
    return { id: useId() }
  },
  data(): { seats: number | undefined } {
    return { seats: 3 }
  },
})
