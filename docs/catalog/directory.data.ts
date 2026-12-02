import { defineLoader } from "vitepress"
import { catalog, componentLabel, sections } from "./index"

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
        const doc = catalog[slug]
        return { slug, title: doc.title, exportName: doc.exportName, label: componentLabel(doc), description: doc.description }
      }),
    }))
  },
})
