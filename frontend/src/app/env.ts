const apiHost =
  typeof window !== 'undefined' && window.location.hostname
    ? window.location.hostname
    : 'localhost';

export const environment = {
  production: false,
  // Backend Django (acompanha o host acessado na rede local)
  apiUrl: `http://${apiHost}:8000/api`,
};
