import { backendUrl } from '../services/backendUrl';

export function getMediaUrl(url) {
  if (!url || !url.startsWith('/uploads/')) return url;

  return `${backendUrl}${url}`;
}