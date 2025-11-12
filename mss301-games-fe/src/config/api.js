// API Configuration
export const API_CONFIG = {
  // Use proxy for development (localhost), direct URL for production
  BASE_URL: import.meta.env.PROD 
    ? 'https://apigateway-se181735-production.up.railway.app' 
    : '',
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
