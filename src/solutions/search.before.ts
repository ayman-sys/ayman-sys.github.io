import type { FetchResults, ShowResults } from './types'

export function createSearch(
  fetchResults: FetchResults,
  show: ShowResults,
) {
  return async (query: string) => {
    const results = await fetchResults(query)

    // Bug: a slow, older reply can land last
    // and replace the newer results.
    show(query, results)
  }
}
