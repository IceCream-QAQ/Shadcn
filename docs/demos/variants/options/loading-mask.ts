import { defineComponent } from 'vue'
import { SLoadingMask } from '@icecreamqaq/shadcn/spinner'
import { SSwitch } from '@icecreamqaq/shadcn/switch'
import { SInput } from '@icecreamqaq/shadcn/input'

export default defineComponent({ components: { SLoadingMask, SSwitch, SInput }, data: () => ({ busy: false }) })
