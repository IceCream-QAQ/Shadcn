/** Map visual groups to absolute input indices. Editing and focus always use the full code. */
export function inputCellGroups(length: number, sizes: readonly number[] = []): number[][] {
  if (!Number.isSafeInteger(length) || length <= 0) return []
  const groups: number[][] = []
  let start = 0
  for (const size of sizes) {
    if (start >= length) break
    if (!Number.isSafeInteger(size) || size <= 0) continue
    const count = Math.min(size, length - start)
    groups.push(Array.from({ length: count }, (_, offset) => start + offset))
    start += count
  }
  if (start < length) groups.push(Array.from({ length: length - start }, (_, offset) => start + offset))
  return groups
}
