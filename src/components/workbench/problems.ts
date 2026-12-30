import type { Component } from 'vue'
import joinAfter from '../../solutions/join.after.ts?raw'
import joinBefore from '../../solutions/join.before.ts?raw'
import outbox from '../../solutions/outbox.ts?raw'
import searchAfter from '../../solutions/search.after.ts?raw'
import searchBefore from '../../solutions/search.before.ts?raw'
import BuildDemo from './BuildDemo.vue'
import DebugDemo from './DebugDemo.vue'
import OptimiseDemo from './OptimiseDemo.vue'

export type ProblemId = 'debug' | 'optimise' | 'build'

interface Problem {
  tab: string
  title: string
  detail: string
  file: string
  before?: string
  after: string
  demo: Component
}

export const problems: Record<ProblemId, Problem> = {
  debug: {
    tab: 'Debug',
    title: 'Search shows the wrong results',
    detail: 'Only when you type fast. The replies come back out of order and the oldest one wins.',
    file: 'search.ts',
    before: searchBefore,
    after: searchAfter,
    demo: DebugDemo,
  },
  optimise: {
    tab: 'Optimise',
    title: 'A report slows down as data grows',
    detail: 'Matching each order to its customer rescans the whole list. One index fixes it.',
    file: 'join.ts',
    before: joinBefore,
    after: joinAfter,
    demo: OptimiseDemo,
  },
  build: {
    tab: 'Build',
    title: 'Keep saving when the network drops',
    detail: 'Go offline, add a few tasks, then reconnect. They send in order and nothing is lost.',
    file: 'outbox.ts',
    after: outbox,
    demo: BuildDemo,
  },
}
