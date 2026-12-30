import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { attachCustomers as joinAfter } from './join.after'
import { attachCustomers as joinBefore } from './join.before'
import { createOutbox } from './outbox'
import { createSearch as searchAfter } from './search.after'
import { createSearch as searchBefore } from './search.before'
import type { OutboxItem } from './types'

beforeEach(() => void vi.useFakeTimers())
afterEach(() => void vi.useRealTimers())

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

describe('search race', () => {
  // Shorter queries match more, so their replies are slower.
  const slowerWhenShort = async (query: string) => {
    await wait(1000 - query.length * 200)
    return [query]
  }
  async function typeNode(createSearch: typeof searchAfter) {
    const shown: string[] = []
    const search = createSearch(slowerWhenShort, (query) => shown.push(query))
    for (const query of ['n', 'no', 'nod', 'node']) void search(query)
    await vi.runAllTimersAsync()
    return shown
  }
  it('the original ends on stale results', async () => {
    expect((await typeNode(searchBefore)).at(-1)).toBe('n')
  })
  it('the fix only ever shows the newest search', async () => {
    expect(await typeNode(searchAfter)).toEqual(['node'])
  })
})

it('both joins return the same rows, including orders with no customer', () => {
  const customers = [{ id: 1, name: 'A' }, { id: 2, name: 'B' }]
  const orders = [{ id: 10, customerId: 2 }, { id: 11, customerId: 9 }]
  expect(joinAfter(orders, customers)).toEqual(joinBefore(orders, customers))
})

describe('outbox', () => {
  it('holds items while offline and sends them in order on reconnect', async () => {
    const sent: string[] = []
    const outbox = createOutbox(async (text) => { await wait(50); sent.push(text) }, () => {})
    outbox.setOnline(false)
    outbox.add('one')
    outbox.add('two')
    await vi.runAllTimersAsync()
    expect(sent).toEqual([])
    outbox.setOnline(true)
    await vi.runAllTimersAsync()
    expect(sent).toEqual(['one', 'two'])
  })
  it('retries an item that failed instead of losing it', async () => {
    let attempts = 0
    let latest: OutboxItem[] = []
    const outbox = createOutbox(
      async () => { if (++attempts === 1) throw new Error('network') },
      (items) => (latest = items),
    )
    outbox.add('one')
    await vi.runAllTimersAsync()
    expect(attempts).toBe(2)
    expect(latest[0]?.status).toBe('saved')
  })
})
