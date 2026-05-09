import { describe, expect, it } from 'vitest';
import { getServerEnv } from './env';

const validEnv = {
  JWT_ACCESS_SECRET: 'a'.repeat(32),
  JWT_REFRESH_SECRET: 'b'.repeat(32),
  DATABASE_URL: 'postgresql://template_app:secret@localhost:5432/template_db',
};

describe('getServerEnv', () => {
  it('parses required API configuration', () => {
    const env = getServerEnv(validEnv);

    expect(env.PORT).toBe(3001);
    expect(env.API_PREFIX).toBe('api');
  });

  it('fails closed when secrets are too short', () => {
    expect(() =>
      getServerEnv({
        ...validEnv,
        JWT_ACCESS_SECRET: 'short',
      }),
    ).toThrow(/JWT_ACCESS_SECRET/);
  });
});
