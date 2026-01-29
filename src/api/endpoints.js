export const BASE_URL_EXAMPLE5 = process.env.REACT_APP_EXAMPLE5_API || 'http://localhost:8080/api';
export const BASE_URL_EXAMPLE06 = process.env.REACT_APP_EXAMPLE06_API || 'http://localhost:8080/api';

// Common public paths (adjust to your backend routes if different)
export const AUTH_LOGIN = `${BASE_URL_EXAMPLE5}/login`;
export const AUTH_LOGIN_AUTH = `${BASE_URL_EXAMPLE5}/auth/login`;
export const AUTH_LOGIN_PUBLIC = `${BASE_URL_EXAMPLE5}/public/login`;
export const AUTH_REGISTER = `${BASE_URL_EXAMPLE5}/register`;
export const USER_BY_EMAIL = (email) => `${BASE_URL_EXAMPLE5}/public/users/email/${encodeURIComponent(email)}`;

export const PRODUCT_LIST = `${BASE_URL_EXAMPLE06}/public/products`;
export const PRODUCT_BY_ID = (id) => `${BASE_URL_EXAMPLE06}/public/products/${id}`;
export const SEARCH_PRODUCTS = (q) => `${BASE_URL_EXAMPLE06}/public/products/search?q=${encodeURIComponent(q)}`;
export const CHECKOUT_ORDER = `${BASE_URL_EXAMPLE06}/public/orders`;


