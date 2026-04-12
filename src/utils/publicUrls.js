export function getPublicAppUrl() {
  const configuredUrl = import.meta.env.VITE_PUBLIC_APP_URL;

  if (configuredUrl) {
    return configuredUrl.replace(/\/+$/, '');
  }

  if (typeof window !== 'undefined') {
    return window.location.origin;
  }

  return '';
}

export function getPublicRegistrationUrl() {
  const baseUrl = getPublicAppUrl();
  return baseUrl ? `${baseUrl}/registro` : '/registro';
}
