// API Configuration
export const API_CONFIG = {
  // Use environment variable or fallback to hardcoded URL
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 
    (import.meta.env.PROD 
      ? 'https://apigateway-se181735-production.up.railway.app' 
      : 'http://localhost:8080'),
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
