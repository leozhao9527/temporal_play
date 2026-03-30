import { z } from 'zod';

const configSchema = z.object({
  NODE_ENV: z.enum(['local', 'development', 'test', 'production']),
  LOGGER_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
  TEMPORAL_API_KEY: z.string(),
  TEMPORAL_NAMESPACE: z.string(),
  TEMPORAL_ADDRESS: z.string(),
});

export type Config = z.infer<typeof configSchema>;

const loadConfig = () => {
  const { data: config, error } = configSchema.safeParse(process.env);

  if (error) {
    throw new Error(`Invalid environment variables: 
      ${z.prettifyError(error)}`);
  }

  return config;
};

export const config = loadConfig();
