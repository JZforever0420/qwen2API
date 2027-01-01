export function getAuthHeader(): Record<string, string> {
  const key = localStorage.getItem('qwen2api_key')?.trim();
  if (!key) return {};
  return { Authorization: `Bearer ${key}` };
}
