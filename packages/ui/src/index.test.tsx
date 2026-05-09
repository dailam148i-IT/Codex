import { describe, expect, it } from 'vitest';
import { cn } from './index';

describe('ui helpers', () => {
  it('joins truthy class names only', () => {
    expect(cn('base', false, undefined, 'active')).toBe('base active');
  });
});
