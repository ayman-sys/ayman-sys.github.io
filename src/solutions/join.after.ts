import type { Customer, Order } from './types'

export function attachCustomers(
  orders: Order[],
  customers: Customer[],
) {
  // Index the customers once, then look each one up.
  const byId = new Map(customers.map((c) => [c.id, c]))

  return orders.map((order) => ({
    ...order,
    customer: byId.get(order.customerId),
  }))
}
