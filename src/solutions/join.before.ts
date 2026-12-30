import type { Customer, Order } from './types'

export function attachCustomers(
  orders: Order[],
  customers: Customer[],
) {
  // Scans the customer list again for every order.
  return orders.map((order) => ({
    ...order,
    customer: customers.find(
      (c) => c.id === order.customerId,
    ),
  }))
}
