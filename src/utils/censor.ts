const DEFAULT_BAD = ['badword', 'foo', 'bar']

export function censor(input: string, banned: string[] = DEFAULT_BAD) {
  if (!input) return input
  const re = new RegExp(`\\b(${banned.map((w) => escapeRegExp(w)).join('|')})\\b`, 'gi')
  return input.replace(re, (m) => '*'.repeat(m.length))
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export default { censor }
