import { z } from 'zod';

export const nodeEnvSchema = z.enum(['development', 'test', 'production']);

export const publicWebEnvSchema = z.object({
  NODE_ENV: nodeEnvSchema.default('development'),
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default('Fullstack Agent Template'),
  NEXT_PUBLIC_API_URL: z.string().url().default('http://localhost:3001/api'),
});

export const serverEnvSchema = z.object({
  NODE_ENV: nodeEnvSchema.default('development'),
  PORT: z.coerce.number().int().positive().default(3001),
  API_PREFIX: z.string().min(1).default('api'),
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  CORS_ORIGIN: z.string().url().default('http://localhost:3000'),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url().default('redis://localhost:6379'),
  LOG_LEVEL: z.enum(['trace', 'debug', 'info', 'warn', 'error']).default('info'),
  SENTRY_DSN: z.string().url().optional().or(z.literal('')),
});

export type PublicWebEnv = z.infer<typeof publicWebEnvSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function parseEnv<TSchema extends z.ZodTypeAny>(
  schema: TSchema,
  input: unknown,
  label = 'environment',
): z.infer<TSchema> {
  const parsed = schema.safeParse(input);

  if (parsed.success) {
    return parsed.data;
  }

  const message = parsed.error.issues
    .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
    .join('; ');

  throw new Error(`Invalid ${label}: ${message}`);
}

export const productionReadinessGates = [
  'typed-config',
  'lint',
  'typecheck',
  'test',
  'build',
  'security-audit',
] as const;
