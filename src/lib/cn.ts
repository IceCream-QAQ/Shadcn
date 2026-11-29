import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

const merge = extendTailwindMerge({ prefix: "sv" })

export function cn(...classes: ClassValue[]) {
  return merge(clsx(classes))
}
