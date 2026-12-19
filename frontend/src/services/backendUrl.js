const configuredBackendUrl = import.meta.env.VITE_BACKEND_URL;
const defaultBackendUrl =
  `${window.location.protocol}//${window.location.hostname || 'localhost'}:3000`;

export const backendUrl = (configuredBackendUrl || defaultBackendUrl).replace(/\/+$/, '');
