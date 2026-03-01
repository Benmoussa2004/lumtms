// src/environments/environment.prod.ts

const BASE_URL = 'http://192.168.1.28:8090';
// ⚠️ À remplacer par ton vrai domaine en production

export const environment = {
  production: true,

  baseUrl: BASE_URL,

  apiUrl: `${BASE_URL}/api`,
  authUrl: `${BASE_URL}/api/v1/auth`,
  adminUrl: `${BASE_URL}/api/v1/admin`
};