// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://apigateway-se181735-production.up.railway.app',
  ENDPOINTS: {
    LOGIN: '/api/auth/login',
    GAMES: '/api/game',
    CATEGORIES: '/api/category',
    PUBLISHERS: '/api/publisher',
  },
};

export const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};
