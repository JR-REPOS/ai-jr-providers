import { BaseAdapter } from './BaseAdapter';
import { OpenAICompatibleAdapter } from './OpenAICompatibleAdapter';
import { AnthropicAdapter } from './AnthropicAdapter';
import { GeminiAdapter } from './GeminiAdapter';

const ADAPTERS = {
  openai: OpenAICompatibleAdapter,
  'openai-compatible': OpenAICompatibleAdapter,
  openrouter: OpenAICompatibleAdapter,
  groq: OpenAICompatibleAdapter,
  ollama: OpenAICompatibleAdapter,
  lmstudio: OpenAICompatibleAdapter,
  vllm: OpenAICompatibleAdapter,
  azure: OpenAICompatibleAdapter,
  custom: OpenAICompatibleAdapter,
  anthropic: AnthropicAdapter,
  gemini: GeminiAdapter,
};

export const ProviderFactory = {
  create(provider) {
    const Adapter = ADAPTERS[provider.providerType] || OpenAICompatibleAdapter;
    return new Adapter(provider);
  },
};
