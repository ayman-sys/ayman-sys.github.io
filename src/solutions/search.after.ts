import type { FetchResults, ShowResults } from './types'

export function createSearch(
  fetchResults: FetchResults,
  show: ShowResults,
) {
  let latest = 0

  return async (query: string) => {
    const request = ++latest
    const results = await fetchResults(query)

    // A newer search has started, so drop this reply.
    if (request !== latest) return
    show(query, results)
  }
}
