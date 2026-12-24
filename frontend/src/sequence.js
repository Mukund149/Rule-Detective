export function parseSequence(text) {
  const parts = text.split(/[\s,]+/).filter(Boolean)
  if (!parts.length) return { error: 'Enter 1 to 8 numbers, such as 4, 8, 15.' }
  if (parts.length > 8) return { error: `That is ${parts.length} numbers. Use 8 or fewer.` }
  const bad = parts.find((p) => !/^\d+$/.test(p) || Number(p) > 99)
  if (bad) return { error: `“${bad}” won’t work. Use whole numbers from 0 to 99.` }
  return { seq: parts.map(Number) }
}
