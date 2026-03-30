import { fileURLToPath } from 'node:url';

import {
  DefaultLogger,
  NativeConnection,
  Runtime,
  Worker,
} from '@temporalio/worker';

import * as activities from './activities';
import { config } from './core/config';
import logger from './core/logger';
import { TASK_QUEUE_NAME } from './shared';

async function run() {
  // Customize the logger to use our logger
  Runtime.install({
    logger: new DefaultLogger('DEBUG', ({ level, message }) => {
      logger[level.toLowerCase() as 'debug' | 'info' | 'warn' | 'error'](
        message,
      );
    }),
  });

  const connection = await NativeConnection.connect({
    address: config.TEMPORAL_ADDRESS,
    tls: true,
    apiKey: config.TEMPORAL_API_KEY,
  });

  const worker = await Worker.create({
    taskQueue: TASK_QUEUE_NAME,
    connection,
    namespace: config.TEMPORAL_NAMESPACE,
    workflowsPath: fileURLToPath(
      new URL('./workflows/index.js', import.meta.url),
    ),
    activities,
  });

  logger.info('Worker started');
  await worker.run();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
