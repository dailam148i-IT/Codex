import { describe, expect, it } from 'vitest';
import { parseEnv, publicWebEnvSchema, serverEnvSchema } from './index';

describe('shared config schemas', () => {
  it('provides safe defaults for public web env', () => {
    const env = parseEnv(publicWebEnvSchema, {}, 'web env');

    expect(env.NEXT_PUBLIC_API_URL).toBe('http://localhost:3001/api');
    expect(env.NODE_ENV).toBe('development');
  });

  it('rejects short server secrets', () => {
    expect(() =>
      parseEnv(
        serverEnvSchema,
        {
          JWT_ACCESS_SECRET: 'short',
          JWT_REFRESH_SECRET: 'also-short',
          DATABASE_URL: 'postgresql://user:pass@localhost:5432/app',
        },
        'server env',
      ),
    ).toThrow(/JWT_ACCESS_SECRET/);
  });
});
