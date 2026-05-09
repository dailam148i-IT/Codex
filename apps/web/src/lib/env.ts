import { z } from 'zod';

const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default('Fullstack Agent Template'),
  NEXT_PUBLIC_API_URL: z.string().url().default('http://localhost:3001/api'),
});

export type PublicEnv = z.infer<typeof publicEnvSchema>;

export function getPublicEnv(
  input: Record<string, string | undefined> = process.env,
): PublicEnv {
  const parsed = publicEnvSchema.safeParse(input);

  if (parsed.success) {
    return parsed.data;
  }

  const message = parsed.error.issues
    .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
    .join('; ');

  throw new Error(`Invalid web environment: ${message}`);
}
