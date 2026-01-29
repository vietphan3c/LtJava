import axiosInstance from "./axiosConfig";
import axios from 'axios';
import {
    AUTH_LOGIN,
    AUTH_LOGIN_AUTH,
    AUTH_LOGIN_PUBLIC,
    AUTH_REGISTER,
    USER_BY_EMAIL,
    BASE_URL_EXAMPLE06,
    PRODUCT_BY_ID,
    SEARCH_PRODUCTS,
    CHECKOUT_ORDER
} from './endpoints';

function callApi(endpoint, method = "GET", body, params) {
    const token = localStorage.getItem("authToken");

    const queryString = new URLSearchParams(params).toString();
    const url = `${endpoint}?${queryString}`;

    const config = {
        method,
        url,
        headers: {
            "Content-Type": "application/json",
            "Authorization": token ? `Bearer ${token}` : undefined,
        },
        data: body ? JSON.stringify(body) : null,
    };

    console.log("callApi url: ", url);
    console.log("callApi token: ", token);

    return axiosInstance(config)
        .then((response) => response.data)
        .catch((error) => {
            console.error("API call error:", error);
            throw error;
        });
}

export function GET_ALL(endpoint, params) {
    return callApi(endpoint, "GET", null, params);
}

const BASE_URL = BASE_URL_EXAMPLE06;

export const GET_ID = async (endpoint, id) => {
    try {
        const token = localStorage.getItem("authToken"); // Lấy token từ localStorage
        const headers = token ? { Authorization: `Bearer ${token}` } : {};

        console.log(`Calling API: ${PRODUCT_BY_ID(id)}`);
        const response = await axios.get(PRODUCT_BY_ID(id), { headers });

        console.log('Response:', response.data);
        return response.data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};


export function POST_ADD(endpoint, data) {
    return callApi(endpoint, "POST", data);
}

export function PUT_EDIT(endpoint, data) {
    return callApi(endpoint, "PUT", data);
}

export function DELETE_ID(endpoint) {
    return callApi(endpoint, "DELETE");
}

export async function LOGIN(body) {
    const headers = {
        accept: "*/*",
        "Content-Type": "application/json",
    };
    // Based on example5 UserController: POST /api/login with { email, password }
    const payload = { email: body.email, password: body.password };
    const res = await axios.post(AUTH_LOGIN, payload, { headers });
    const authHeader = res.headers?.authorization || res.headers?.Authorization;
    const tokenFromHeader = authHeader?.startsWith('Bearer ')
        ? authHeader.substring(7)
        : authHeader;
    const token = res.data?.token || res.data?.accessToken || res.data?.message || tokenFromHeader;
    return { ...res, normalizedToken: token };
}

export function GET_USER_INFO(email) {
    console.log('Getting user info for email:', email);
    const token = localStorage.getItem("authToken");
    console.log('Using token:', token);

    return axiosInstance({
        method: 'GET',
        url: USER_BY_EMAIL(email),
        headers: {
            "Content-Type": "application/json",
            "Authorization": token ? `Bearer ${token}` : ''
        }
    })
        .then(response => {
            console.log('User info response:', response.data);
            return response.data;
        })
        .catch(error => {
            console.error('Error fetching user info:', error);
            throw error;
        });
}

// Nếu bạn muốn test API riêng, thêm hàm này
export function TEST_USER_INFO(email) {
    console.log('Testing user info API for email:', email);
    const token = localStorage.getItem("authToken");

    return fetch(USER_BY_EMAIL(email), {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        credentials: 'include' // Thêm option này
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            console.log('Test API response:', data);
            return data;
        })
        .catch(error => {
            console.error('Test API error:', error);
            throw error;
        });
}
export async function REGISTER(body) {
    const headers = {
        accept: "*/*",
        "Content-Type": "application/json",
    };
    // Build a tolerant payload to satisfy various backend field names
    const payload = {
        ...body,
        username: body.username || body.email,
        role: body.role || body.roles || 'USER'
    };
    try {
        const res = await axios.post(AUTH_REGISTER, payload, { headers });
        return res;
    } catch (err) {
        // Fallback: some backends expose /auth/register
        if (err?.response?.status === 404) {
            const fallback = `${BASE_URL}/auth/register`;
            const res2 = await axios.post(fallback, payload, { headers });
            return res2;
        }
        // Another common path is /public/register
        if (err?.response?.status === 404) {
            const fallbackPublic = `${BASE_URL}/public/register`;
            const res3 = await axios.post(fallbackPublic, payload, { headers });
            return res3;
        }
        throw err;
    }
}

export async function SEARCH(q) {
    const token = localStorage.getItem("authToken");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const attempts = [
        { url: SEARCH_PRODUCTS(q), config: {} },
        { url: `${BASE_URL_EXAMPLE06}/public/products/search`, config: { params: { q } } },
        { url: `${BASE_URL_EXAMPLE06}/public/products/search`, config: { params: { query: q } } },
        { url: `${BASE_URL_EXAMPLE06}/public/products/search`, config: { params: { keyword: q } } },
        { url: `${BASE_URL_EXAMPLE06}/public/products`, config: { params: { q } } },
        { url: `${BASE_URL_EXAMPLE06}/public/products`, config: { params: { search: q } } },
        { url: `${BASE_URL_EXAMPLE06}/public/products`, config: { params: { name: q } } },
    ];
    let lastError;
    for (const attempt of attempts) {
        try {
            const res = await axios.get(attempt.url, { headers, ...attempt.config });
            return res.data;
        } catch (err) {
            lastError = err;
            const status = err?.response?.status;
            if (status && ![400, 404, 500].includes(status)) {
                throw err;
            }
        }
    }
    throw lastError || new Error('Search failed');
}

export async function CHECKOUT(data) {
    const token = localStorage.getItem("authToken");
    const headers = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
    };
    const res = await axios.post(CHECKOUT_ORDER, data, { headers });
    return res.data;
}
export function LOGOUT() {
    console.log("Logging out...");
    localStorage.removeItem("authToken"); // Xoá token khỏi localStorage
    // Nếu bạn muốn redirect user sau khi logout, có thể thêm:
    // window.location.href = "/login"; 
}
