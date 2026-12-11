import { defineComponent } from 'vue'
import { SUpload, type UploadFile } from '@icecreamqaq/shadcn/upload'

export default defineComponent({
  components: { SUpload },
  data: () => ({ files: [] as UploadFile[] }),
  methods: {
    async readFile(file: File, { signal }: { signal: AbortSignal }): Promise<UploadFile> {
      await file.arrayBuffer()
      signal.throwIfAborted()
      return { id: crypto.randomUUID(), name: file.name }
    },
  },
})
