import { describe, expect, it, vi } from 'vitest';

const ctor = vi.hoisted(() => vi.fn());
vi.mock('../azure/AzureOpenAIModel.js', () => ({
  AzureOpenAIModel: class {
    /**
     * Records constructor configuration passed to the mocked model.
     *
     * @param config - Configuration passed to `AzureOpenAIModel`
     */
    constructor(config: unknown) {
      ctor(config);
    }
  },
}));

import { createFusionAiModelStrategy } from './fusion-model.strategy.js';
import type { FusionAiStrategyModules } from './fusion-ai-strategy.js';

// Only service discovery is used before a model is created, so a partial stub is cast
const modules = {
  serviceDiscovery: { resolveService: async () => ({ uri: 'https://ai.example/' }) },
  auth: {},
} as unknown as FusionAiStrategyModules;

describe('createFusionAiModelStrategy', () => {
  it('sends the requested reasoning effort as reasoning_effort on every call', async () => {
    const strategy = await createFusionAiModelStrategy(modules);

    strategy.createModel('gpt-6-luna', { reasoningEffort: 'none' });

    expect(ctor).toHaveBeenLastCalledWith(
      expect.objectContaining({
        azureOpenAIApiDeploymentName: 'gpt-6-luna',
        modelKwargs: { reasoning_effort: 'none' },
      }),
    );
  });

  it('sends no reasoning_effort when none is requested', async () => {
    const strategy = await createFusionAiModelStrategy(modules);

    strategy.createModel('gpt-6-luna');

    expect(ctor.mock.lastCall?.[0]).not.toHaveProperty('modelKwargs');
  });
});
