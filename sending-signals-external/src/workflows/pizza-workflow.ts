import {
  ApplicationFailure,
  proxyActivities,
  log,
  defineSignal,
  setHandler,
  condition,
  defineQuery,
} from '@temporalio/workflow';

import type * as activities from '../activities';
import type { Distance, OrderConfirmation, PizzaOrder } from '../shared';
import { PIZZA_ORDER_FULFILLED_SIGNAL } from '../shared';

const { sendBill, getDistance } = proxyActivities<typeof activities>({
  startToCloseTimeout: '5 seconds',
  retry: {
    maximumInterval: '10 seconds',
  },
});

export const fulfillOrderSignal = defineSignal<[boolean]>(
  PIZZA_ORDER_FULFILLED_SIGNAL,
);

export const orderStatusQuery =
  defineQuery<PizzaOrder['orderStatus']>('orderStatusQuery');

export async function pizzaWorkflow(
  order: PizzaOrder,
): Promise<OrderConfirmation | void> {
  let totalPrice = 0;
  let signalProcessed = false;

  setHandler(orderStatusQuery, () => {
    return order.orderStatus;
  });

  if (order.isDelivery) {
    let distance: Distance | undefined;

    try {
      distance = await getDistance(order.address);
    } catch (e) {
      order.orderStatus = 'Canceled';
      log.error('Unable to get distance', {});
      throw e;
    }
    if (distance.kilometers > 25) {
      order.orderStatus = 'Canceled';
      throw new ApplicationFailure('Customer lives too far away for delivery');
    }
  }

  for (const pizza of order.items) {
    totalPrice += pizza.price;
  }

  order.orderStatus = 'Preparing pizzas';

  setHandler(fulfillOrderSignal, (isOrderFulfilled) => {
    order.isFulfilled = isOrderFulfilled;

    signalProcessed = isOrderFulfilled;
    order.orderStatus = isOrderFulfilled ? 'Fulfilled' : 'Canceled';
  });

  // await condition(() => signalProcessed, 3000);
  await condition(() => signalProcessed);

  order.isFulfilled = true;

  if (order.isFulfilled) {
    const bill = {
      customerID: order.customer.customerID,
      orderNumber: order.orderNumber,
      amount: totalPrice,
      description: 'Pizza',
    };

    try {
      return await sendBill(bill);
    } catch (e) {
      log.error('Unable to bill customer', {});
      throw e;
    }
  } else {
    //If the order is not fulfilled, handle accordingly
    log.info('Order was not fulfilled. Not billing customer.');
  }
}
