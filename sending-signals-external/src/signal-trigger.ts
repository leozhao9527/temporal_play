import { Client, Connection } from '@temporalio/client';

import { config } from './core/config';
import { fulfillOrderSignal } from './workflows';

async function main() {
  const connection = await Connection.connect({
    address: config.TEMPORAL_ADDRESS,
    tls: true,
    apiKey: config.TEMPORAL_API_KEY,
  });

  const client = new Client({
    connection,
    namespace: config.TEMPORAL_NAMESPACE,
  });
  const pizzaWorkflowHandle = await client.workflow.getHandle(
    `pizza-workflow-order-Z1238`,
  );
  await pizzaWorkflowHandle.signal(fulfillOrderSignal, true);
}

main();
