import { AzureOpenAIModel } from '../azure/AzureOpenAIModel.js';
import type { IModel } from '../types.js';
import { STRATEGY_TYPE } from './static.js';
import type { ModelOptions, ModelStrategy } from './types.js';
import { acquireFusionToken } from './acquire-fusion-token.js';
import type { FusionAiStrategyModules } from './fusion-ai-strategy.js';

/** Strategy name for the default Fusion model strategy. */
export const FUSION_MODEL_STRATEGY_NAME = 'fusion-ai-model-strategy' as const;

/** @internal Default Azure OpenAI API version used by the Fusion model strategy. */
const DEFAULT_API_VERSION = '2025-01-01-preview' as const;

/**
 * Creates a {@link ModelStrategy} backed by the Fusion AI service discovered
 * via service discovery.
 *
 * Resolves the AI service endpoint once at creation time so that all clients
 * produced by {@link ModelStrategy.createModel} share the same base URL.
 * Each call to `createModel` returns a new {@link AzureOpenAIModel} instance
 * bound to the requested deployment name.
 *
 * @param modules - The auth and service discovery module instances required to
 *   resolve the AI service endpoint and acquire MSAL tokens.
 * @returns A promise that resolves to the fully configured {@link ModelStrategy}.
 *
 * @example
 * ```typescript
 * const strategy = await createFusionAiModelStrategy({ auth, serviceDiscovery });
 * const model = strategy.createModel('gpt-4.1');
 * const reply = await model.invoke('Summarise the quarterly report');
 * ```
 */
// Deliberately co-located with `FUSION_MODEL_STRATEGY_NAME` above
// fusion-lint-disable-next-line single-export-per-file
export const createFusionAiModelStrategy = async (
  modules: FusionAiStrategyModules,
): Promise<ModelStrategy> => {
  // Resolve the AI service once — the resulting endpoint and credentials are
  // shared across all clients created by this strategy instance.
  const service = await modules.serviceDiscovery.resolveService('ai');

  // Service discovery returns a full URI (e.g. https://ai.test.api.fusion-dev.net or
  // http://localhost:3000/@fusion-api/ai when proxied by the dev server).
  // LangChain constructs: `${azureOpenAIBasePath}/${deploymentName}` as the baseURL for the openai SDK.
  // The openai@6 AzureOpenAI client prepends `/deployments/${model}` to every request path
  // UNLESS the baseURL already contains '/deployments' (which suppresses the injection).
  // So basePath must end with '/openai/deployments' so the final baseURL becomes
  // `{serviceUri}/openai/deployments/{model}` and the SDK does not double-insert the deployment segment.
  const baseUri = service.uri.replace(/\/+$/, '');
  const basePath = `${baseUri}/openai/deployments`;

  return {
    name: FUSION_MODEL_STRATEGY_NAME,
    type: STRATEGY_TYPE.MODEL,
    createModel: (model: string, options?: ModelOptions): IModel => {
      return new AzureOpenAIModel({
        ...(options?.reasoningEffort && {
          modelKwargs: { reasoning_effort: options.reasoningEffort },
        }),
        azureOpenAIBasePath: basePath,
        azureOpenAIApiDeploymentName: model,
        azureOpenAIApiVersion: DEFAULT_API_VERSION,
        defaultHeaders: modules.defaultHeaders,
        azureADTokenProvider: async () => {
          const { token } = await acquireFusionToken(modules.auth, service);
          return token;
        },
      });
    },
  };
};
