// Standalone client-side fallback translation adapter for unsupported browsers
// (iPhone Safari, Android Chrome, Safari, Firefox, older Edge/Chrome).
// Never redirects users to external translation websites and strictly blocks timed exams.

export function validateTranslateEndpoint(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password && !url.hash && !url.search) {
      return url.href;
    }
  } catch {
    // invalid endpoint
  }
  return '';
}

export async function translateWithFallbackServer({
  text,
  endpoint,
  context = '',
  mode = 'technical',
  timed = false,
  timeoutMs = 12000,
  fetchImpl = globalThis.fetch,
}) {
  if (timed) throw Error('timed_exam_blocked');
  const safeEndpoint = validateTranslateEndpoint(endpoint);
  if (!safeEndpoint) throw Error('endpoint_unconfigured');

  const trimmed = String(text || '').trim();
  if (!trimmed || trimmed.length > 500 || !/[a-z]/i.test(trimmed)) {
    throw Error('invalid_text');
  }

  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : 0;
  try {
    const res = await fetchImpl(safeEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      cache: 'no-store',
      redirect: 'error',
      body: JSON.stringify({
        text: trimmed,
        source: 'en',
        target: 'ko',
        mode,
        ...(context ? { context: String(context).slice(0, 120) } : {}),
      }),
      ...(controller ? { signal: controller.signal } : {}),
    });
    const data = await res.json().catch(() => null);
    if (res.status === 429) throw Error('rate_limited');
    if (!res.ok || data?.ok !== true || typeof data.translation !== 'string' || !data.translation.trim()) {
      throw Error('server_failed');
    }
    return {
      translation: data.translation.trim(),
      provider: data.provider || 'server',
      model: data.model || '',
      cached: Boolean(data.cached),
      matchedTerms: Array.isArray(data.matchedTerms) ? data.matchedTerms : [],
    };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
