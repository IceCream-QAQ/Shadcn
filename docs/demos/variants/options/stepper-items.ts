import { defineComponent } from 'vue'
import { SStepper } from '@icecreamqaq/shadcn/stepper'

const steps = [
  { step: 1, label: '草稿', completed: true },
  { step: 2, label: '评审' },
  { step: 3, label: '归档', disabled: true, description: '评审结束后开放' },
]

export default defineComponent({
  components: { SStepper },
  data() { return { steps, active: 2 as number | undefined } },
})
