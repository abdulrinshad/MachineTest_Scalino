const DEFAULT_SERVER_ORIGIN = (() => {
  if (import.meta.env.VITE_SERVER_ORIGIN) {
    return import.meta.env.VITE_SERVER_ORIGIN.replace(/\/+$/, '');
  }
  const apiUrl = import.meta.env.VITE_API_BASE_URL || '';
  try {
    return new URL(apiUrl).origin;
  } catch {
    return '';
  }
})();

/**
 * Resolves ExistingImagePath / CustomerExistingImagePath returned by the backend
 * into an absolute URL usable in <img> elements.
 * @param {string|null|undefined} path
 * @returns {string}
 */
export function resolveImageUrl(path) {
  if (!path || typeof path !== 'string') return '';

  const trimmed = path.trim();
  if (!trimmed) return '';

  if (/^(https?:\/\/|data:|blob:)/i.test(trimmed)) {
    return trimmed;
  }

  if (!DEFAULT_SERVER_ORIGIN) {
    return trimmed;
  }

  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const fullUrl = `${DEFAULT_SERVER_ORIGIN}${normalizedPath}`;
  return fullUrl.includes(' ') ? encodeURI(fullUrl) : fullUrl;
}
