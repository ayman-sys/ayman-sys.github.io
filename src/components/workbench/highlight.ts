export interface Token { text: string; kind: 'comment' | 'string' | 'keyword' | 'plain' }

const PATTERN =
  /(\/\/.*)|('[^'\n]*')|\b(export|function|return|const|let|async|await|new|if|for|while|try|catch|finally|break|void)\b/g

/** Just enough highlighting for the short snippets on this page. Not a TypeScript parser. */
export function highlight(code: string): Token[] {
  const tokens: Token[] = []
  let end = 0
  for (const match of code.matchAll(PATTERN)) {
    if (match.index > end) tokens.push({ text: code.slice(end, match.index), kind: 'plain' })
    tokens.push({ text: match[0], kind: match[1] ? 'comment' : match[2] ? 'string' : 'keyword' })
    end = match.index + match[0].length
  }
  if (end < code.length) tokens.push({ text: code.slice(end), kind: 'plain' })
  return tokens
}

/** The type import is noise in a snippet, so it is left out of the display. */
export const withoutImports = (source: string) => source.replace(/^import .*\n+/gm, '').trimEnd()

/** Indexes of the lines in `lines` that `other` does not have, using the longest common subsequence. */
export function changedLines(lines: string[], other: string[]): Set<number> {
  const common = Array.from({ length: lines.length + 1 }, () => new Array<number>(other.length + 1).fill(0))
  for (let i = lines.length - 1; i >= 0; i--) {
    for (let j = other.length - 1; j >= 0; j--) {
      common[i]![j] = lines[i] === other[j] ? common[i + 1]![j + 1]! + 1 : Math.max(common[i + 1]![j]!, common[i]![j + 1]!)
    }
  }
  const changed = new Set<number>()
  let j = 0
  for (let i = 0; i < lines.length; ) {
    if (j < other.length && lines[i] === other[j]) { i++; j++ }
    else if (j < other.length && common[i]![j + 1]! >= common[i + 1]![j]!) j++
    else changed.add(i++)
  }
  return changed
}
