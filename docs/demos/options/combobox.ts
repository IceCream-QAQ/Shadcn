import { defineComponent } from 'vue'
import { SCombobox, SOption, SOptionGroup } from '@icecreamqaq/shadcn/combobox'

export default defineComponent({
  components: { SCombobox, SOption, SOptionGroup },
  data() { return { city: undefined as string | undefined } },
})
