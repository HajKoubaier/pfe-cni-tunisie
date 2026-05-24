const BACKEND_URL = 'http://127.0.0.1:3005';

/** Encode path segments (spaces, accents) for valid image URLs */
const encodeAssetPath = (path: string): string =>
  path
    .split('/')
    .map((segment, index) => (index === 0 ? segment : encodeURIComponent(segment)))
    .join('/');

/**
 * Resolves uploaded files and static assets to a browser-loadable URL.
 */
export const resolveFileUrl = (url: string | undefined): string => {
  if (!url || typeof url !== 'string') return '';

  const trimmed = url.trim();
  if (!trimmed) return '';

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }

  const normalized = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const encoded = encodeAssetPath(normalized);

  // Uploaded media: same origin in browser (Vite proxy → backend in dev)
  if (
    encoded.startsWith('/uploads') ||
    encoded.startsWith('/documents')
  ) {
    if (typeof window !== 'undefined' && window.location?.origin) {
      return `${window.location.origin}${encoded}`;
    }
    return `${BACKEND_URL}${encoded}`;
  }

  return encoded;
};

export { BACKEND_URL };
