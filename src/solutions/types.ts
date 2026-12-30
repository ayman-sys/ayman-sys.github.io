export type FetchResults = (query: string) => Promise<string[]>
export type ShowResults = (query: string, results: string[]) => void

export interface Customer { id: number; name: string }
export interface Order { id: number; customerId: number }

export interface OutboxItem { id: number; text: string; status: 'waiting' | 'sending' | 'saved' }
export type Send = (text: string) => Promise<void>
