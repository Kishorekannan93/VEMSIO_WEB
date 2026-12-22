export const appConfig = Object.freeze({
  name: import.meta.env.VITE_APP_NAME || 'VEMSIO',
  environment: import.meta.env.VITE_APP_ENV || import.meta.env.MODE || 'production',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
});
