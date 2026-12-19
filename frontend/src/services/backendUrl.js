const localApiUrl =
  `${window.location.protocol}//${window.location.hostname || 'localhost'}:3000/api`;
const configuredApiUrl = import.meta.env.VITE_API_URL;
const selectedApiUrl = configuredApiUrl || (import.meta.env.DEV ? localApiUrl : '');

if (!selectedApiUrl) {
  throw new Error('VITE_API_URL must be configured for production builds');
}

export const apiBaseUrl = selectedApiUrl.replace(/\/+$/, '');
export const backendUrl = apiBaseUrl.replace(/\/api$/i, '');
