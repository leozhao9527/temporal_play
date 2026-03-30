import { Connection, Client } from '@temporalio/client';

import {
  type Address,
  type Customer,
  type Pizza,
  type PizzaOrder,
  TASK_QUEUE_NAME,
} from './shared';
import { pizzaWorkflow } from './workflows';

import { config } from '@/core/config';

async function run() {
  const connection = await Connection.connect({
    address: config.TEMPORAL_ADDRESS,
    tls: true,
    apiKey: config.TEMPORAL_API_KEY,
  });

  const client = new Client({
    connection,
    namespace: config.TEMPORAL_NAMESPACE,
  });

  const order = createPizzaOrder();

  const pizzaWorkflowHandle = await client.workflow.start(pizzaWorkflow, {
    args: [order],
    taskQueue: TASK_QUEUE_NAME,
    workflowId: `pizza-workflow-order-${order.orderNumber}`,
    typedSearchAttributes: [],
  });

  // optional: wait for client result
  console.log(await pizzaWorkflowHandle.result());
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

function createPizzaOrder(): PizzaOrder {
  const customer: Customer = {
    customerID: 12983,
    name: 'María García',
    email: 'maria1985@example.com',
    phone: '415-555-7418',
  };

  const address: Address = {
    line1: '701 Mission Street',
    line2: 'Apartment 9C',
    city: 'San Francisco',
    state: 'CA',
    postalCode: '94103',
  };

  const p1: Pizza = {
    description: 'Large, with mushrooms and onions',
    price: 1500,
  };

  const p2: Pizza = {
    description: 'Small, with pepperoni',
    price: 1200,
  };

  const items: Pizza[] = [p1, p2];

  const order: PizzaOrder = {
    orderNumber: 'Z1238',
    customer,
    items,
    address,
    isDelivery: true,
    isFulfilled: false,
    orderStatus: 'Created',
  };

  return order;
}
