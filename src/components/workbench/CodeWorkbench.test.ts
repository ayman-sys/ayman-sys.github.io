import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import CodeWorkbench from './CodeWorkbench.vue'
import { changedLines, highlight, withoutImports } from './highlight'

beforeEach(() => void vi.useFakeTimers())
afterEach(() => void vi.useRealTimers())

describe('CodeWorkbench', () => {
  it('reproduces the search bug, then shows it fixed', async () => {
    const bench = mount(CodeWorkbench)
    await vi.advanceTimersByTimeAsync(4000)
    expect(bench.get('[role=status]').text()).toContain('Wrong: showing results for “n”')

    await bench.findAll('button').find((b) => b.text() === 'After')!.trigger('click')
    await vi.advanceTimersByTimeAsync(4000)
    expect(bench.get('[role=status]').text()).toContain('Correct: showing results for “node”')
    expect(bench.get('pre').text()).toContain('if (request !== latest) return')
    expect(bench.findAll('.added').length).toBeGreaterThan(2)
    bench.unmount()
  })
})

it('highlighting never changes the code', () => {
  const code = "import x from 'y'\n\nconst a = 'b' // note\nreturn a\n"
  expect(highlight(code).map((t) => t.text).join('')).toBe(code)
  expect(withoutImports(code)).toBe("const a = 'b' // note\nreturn a")
})

it('marks only the lines that differ', () => {
  expect([...changedLines(['a', 'x', 'b', 'c'], ['a', 'b', 'y', 'c'])]).toEqual([1])
  expect([...changedLines(['a', 'b', 'y', 'c'], ['a', 'x', 'b', 'c'])]).toEqual([2])
  expect(changedLines(['a'], ['a']).size).toBe(0)
})
