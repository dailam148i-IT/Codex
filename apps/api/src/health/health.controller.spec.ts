import { describe, expect, it } from 'vitest';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('returns a stable health payload', () => {
    const response = new HealthController().getHealth();

    expect(response.status).toBe('ok');
    expect(response.service).toBe('api');
    expect(response.timestamp).toEqual(expect.any(String));
    expect(response.uptime).toEqual(expect.any(Number));
  });
});
