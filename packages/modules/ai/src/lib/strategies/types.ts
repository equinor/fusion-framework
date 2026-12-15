import type { STRATEGY_TYPE } from './static.js';
import type { IVectorStore, IModel, IEmbed } from '../types.js';

/** Common shape shared by all strategy types. */
export interface BaseStrategy {
  /** Unique name used to look up this strategy at runtime. */
  name: string;
  /** Discriminator indicating the capability this strategy provides. */
  type: (typeof STRATEGY_TYPE)[keyof typeof STRATEGY_TYPE];
}

/**
 * Per-model request settings applied to every call made by a model client.
 *
 * Set here rather than per call because LangChain drops reasoning call options for
 * deployment names it does not recognise as reasoning models.
 */
export type ModelOptions = {
  /**
   * Sent as `reasoning_effort` on every request.
   *
   * GPT-6 deployments reject function tools on Chat Completions unless this is `'none'`,
   * so set `'none'` when binding tools to a model such as `gpt-6-luna`. Deployments that
   * do not support `'none'` (for example `gpt-6.1-sol`) reject it.
   */
  reasoningEffort?: 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh';
};

/** Strategy that creates language model clients. */
export interface ModelStrategy extends BaseStrategy {
  type: typeof STRATEGY_TYPE.MODEL;
  /** Creates a new {@link IModel} for the given deployment name and request settings. */
  createModel: (model: string, options?: ModelOptions) => IModel;
}

/** Strategy that creates text-embedding clients. */
export interface EmbedStrategy extends BaseStrategy {
  type: typeof STRATEGY_TYPE.EMBED;
  /** Creates a new {@link IEmbed} for the given deployment name. */
  createClient: (model?: string) => IEmbed;
}

/** Strategy that creates vector store (document search) clients. */
export interface IndexStrategy extends BaseStrategy {
  type: typeof STRATEGY_TYPE.INDEX;
  /** Creates a new {@link IVectorStore} wired to the given embedder and index. */
  createStore: (embed: IEmbed, indexName: string) => IVectorStore;
}

/** Union of all valid strategy type values (e.g. `'model' | 'embed' | 'index'`). */
export type StrategyType = (typeof STRATEGY_TYPE)[keyof typeof STRATEGY_TYPE];

/**
 * Conditional type mapping a {@link StrategyType} discriminator to its
 * corresponding strategy interface.
 */
export type Strategy<T extends StrategyType = StrategyType> = T extends typeof STRATEGY_TYPE.MODEL
  ? ModelStrategy
  : T extends typeof STRATEGY_TYPE.EMBED
    ? EmbedStrategy
    : T extends typeof STRATEGY_TYPE.INDEX
      ? IndexStrategy
      : never;
