import {
  getExternalWorkflowHandle,
  proxyActivities,
} from '@temporalio/workflow';

import type * as activities from '../activities';
import type { PizzaOrder } from '../shared';

import { fulfillOrderSignal } from './pizza-workflow';

const { makePizzas, deliverPizzas } = proxyActivities<typeof activities>({
  startToCloseTimeout: '5 seconds',
  retry: {
    maximumInterval: '10 seconds',
  },
});

export async function fulfillOrderWorkflow(order: PizzaOrder) {
  // TODO Part C: Use getExternalWorkflowHandle to create
  // a handle to the pizzaWorkflow Workflow ID.
  // The Workflow ID can be found in the client.ts file.
  // An example of how to do this is below:
  // const exampleHandle = getExternalWorkflowHandle(`workflow-id-to-signal`);
  const pizzaWorkflowHandle = getExternalWorkflowHandle(
    `pizza-workflow-order-${order.orderNumber}`,
  );
  try {
    await makePizzas(order);
    await deliverPizzas(order);
    // TODO Part D: Signal the pizzaWorkflow that the order is
    // fulfilled successfully by using fulfillOrderSignal along
    // with true to signal that the order was fulfilled successfully
    // An example of how to do this is below:
    // await exampleHandle.signal(exampleSignal, \"myInput\");
    await pizzaWorkflowHandle.signal(fulfillOrderSignal, true);
    return 'order fulfilled';
  } catch (error) {
    // TODO Part D: Signal the pizzaWorkflow that the order failed
    // by using the fulfillOrderSignal and false
    // to signal that the order was not done successfully
    await pizzaWorkflowHandle.signal(fulfillOrderSignal, false);
    return 'order not fulfilled';
  }
}
