import { describe, expect, it } from 'vitest';
import { getPublicEnv } from './env';

describe('getPublicEnv', () => {
  it('returns safe defaults for a fresh clone', () => {
    const env = getPublicEnv({});

    expect(env.NEXT_PUBLIC_APP_NAME).toBe('Fullstack Agent Template');
    expect(env.NEXT_PUBLIC_API_URL).toBe('http://localhost:3001/api');
  });

  it('rejects invalid API URLs', () => {
    expect(() => getPublicEnv({ NEXT_PUBLIC_API_URL: 'not-a-url' })).toThrow(
      /NEXT_PUBLIC_API_URL/,
    );
  });
});
