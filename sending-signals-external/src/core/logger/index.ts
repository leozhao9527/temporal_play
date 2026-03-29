import pino from 'pino';

import { config, type Config } from '@/core/config';

export const createLogger = (config: Config) =>
  pino({
    level: config.LOGGER_LEVEL,
    serializers: {
      err: pino.stdSerializers.err,
      error: pino.stdSerializers.err,
    },
    formatters: {
      level: (label) => {
        return { level: label };
      },
    },
    transport:
      config.NODE_ENV === 'local'
        ? {
            target: 'pino-pretty',
          }
        : undefined,
    redact: {
      paths: ['req.headers.authorization'],
    },
  });

const logger = createLogger(config);
export default logger;
