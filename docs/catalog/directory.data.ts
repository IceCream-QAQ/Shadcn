import { defineLoader } from "vitepress"
import { catalog, sections } from "./index"

interface DirectoryGroup {
  id: string
  title: string
  items: { slug: string, title: string, exportName: string, label: string, description: string }[]
}

declare const data: DirectoryGroup[]
export { data }

export default defineLoader({
  watch: ["./*.ts"],
  load(): DirectoryGroup[] {
    return sections.map(({ id, title, slugs }) => ({
      id, title,
      items: slugs.map(slug => {
        const { title, exportName, label, description } = catalog[slug]
        return { slug, title, exportName, label, description }
      }),
    }))
  },
})
