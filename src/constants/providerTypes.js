export const PROVIDER_TYPES = [
  { id: 'openai', label: 'OpenAI', defaultEndpoint: 'https://api.openai.com/v1', authHeader: 'Authorization', authPrefix: 'Bearer ' },
  { id: 'anthropic', label: 'Anthropic', defaultEndpoint: 'https://api.anthropic.com/v1', authHeader: 'x-api-key', authPrefix: '', defaultHeaders: { 'anthropic-version': '2023-06-01' } },
  { id: 'gemini', label: 'Gemini', defaultEndpoint: 'https://generativelanguage.googleapis.com/v1beta', authHeader: 'x-goog-api-key', authPrefix: '' },
  { id: 'openrouter', label: 'OpenRouter', defaultEndpoint: 'https://openrouter.ai/api/v1', authHeader: 'Authorization', authPrefix: 'Bearer ' },
  { id: 'groq', label: 'Groq', defaultEndpoint: 'https://api.groq.com/openai/v1', authHeader: 'Authorization', authPrefix: 'Bearer ' },
  { id: 'azure', label: 'Azure OpenAI', defaultEndpoint: 'https://YOUR_RESOURCE.openai.azure.com', authHeader: 'api-key', authPrefix: '' },
  { id: 'ollama', label: 'Ollama', defaultEndpoint: 'http://localhost:11434/v1', authHeader: 'Authorization', authPrefix: 'Bearer ' },
  { id: 'lmstudio', label: 'LM Studio', defaultEndpoint: 'http://localhost:1234/v1', authHeader: 'Authorization', authPrefix: 'Bearer ' },
  { id: 'vllm', label: 'vLLM', defaultEndpoint: 'http://localhost:8000/v1', authHeader: 'Authorization', authPrefix: 'Bearer ' },
  { id: 'openai-compatible', label: 'OpenAI Compatible', defaultEndpoint: 'https://', authHeader: 'Authorization', authPrefix: 'Bearer ' },
  { id: 'custom', label: 'Custom', defaultEndpoint: 'https://', authHeader: 'Authorization', authPrefix: 'Bearer ' },
];

export const PROVIDER_TYPE_MAP = PROVIDER_TYPES.reduce((acc, p) => {
  acc[p.id] = p;
  return acc;
}, {});

export function getProviderType(id) {
  return PROVIDER_TYPE_MAP[id] || PROVIDER_TYPE_MAP['custom'];
}
