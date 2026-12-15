import { afterEach, describe, expect, it } from 'vitest';
import { Command } from 'commander';

import { withOptions } from './with-options.js';

// Parses argv through a fresh chat command and returns the resolved options.
const parse = (argv: string[]) => {
  const command = withOptions(
    new Command('chat').exitOverride().action(() => {}),
    {
      includeChat: true,
    },
  );
  command.configureOutput({ writeErr: () => {} });
  command.parse(argv, { from: 'user' });
  return command.opts();
};

describe('withOptions --reasoning-effort', () => {
  afterEach(() => {
    delete process.env.FUSION_AI_REASONING_EFFORT;
  });

  it('is unset by default so the deployment default applies', () => {
    expect(parse([]).reasoningEffort).toBeUndefined();
  });

  it('accepts a supported effort', () => {
    expect(parse(['--reasoning-effort', 'high']).reasoningEffort).toBe('high');
  });

  it('reads FUSION_AI_REASONING_EFFORT', () => {
    process.env.FUSION_AI_REASONING_EFFORT = 'low';
    expect(parse([]).reasoningEffort).toBe('low');
  });

  it('rejects an unsupported effort', () => {
    expect(() => parse(['--reasoning-effort', 'extreme'])).toThrow();
  });
});
