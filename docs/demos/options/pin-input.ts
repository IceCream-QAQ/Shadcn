import { defineComponent } from "vue"
import { SPinInput, SPinInputGroup, SPinInputSlot } from "@icecreamqaq/shadcn/pin-input"

export default defineComponent({
  components: { SPinInput, SPinInputGroup, SPinInputSlot },
  data(): { digits: (number | undefined)[] } {
    return { digits: [] }
  },
})
