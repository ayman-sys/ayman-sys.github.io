import type { OutboxItem, Send } from './types'

export function createOutbox(
  send: Send,
  onChange: (items: OutboxItem[]) => void,
) {
  const items: OutboxItem[] = []
  let online = true
  let busy = false
  const changed = () => onChange(items.map((item) => ({ ...item })))

  // Sends one item at a time, so the order is kept.
  async function flush() {
    if (busy || !online) return
    busy = true
    let next: OutboxItem | undefined
    while (online && (next = items.find((i) => i.status !== 'saved'))) {
      next.status = 'sending'
      changed()
      try {
        await send(next.text)
        next.status = 'saved'
      } catch {
        next.status = 'waiting'
        setTimeout(flush, 1000)
        break
      } finally {
        changed()
      }
    }
    busy = false
  }

  return {
    add(text: string) {
      items.push({ id: items.length + 1, text, status: 'waiting' })
      changed()
      void flush()
    },
    setOnline(value: boolean) {
      online = value
      void flush()
    },
  }
}
