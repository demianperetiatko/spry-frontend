import {authProvider} from "./auth";

const BACKEND_URL = (() => {
    console.log(process.env.REACT_APP_ENV)
    if (process.env.REACT_APP_ENV === 'production') {
        return  'https://spry-backend-dot-spry-398908.appspot.com';
    }
    return 'http://localhost:8000';
})();


const getHeaders = (skipAuth = false) => {
    const headers = {
        'Content-Type': 'application/json',
    };
    if (!skipAuth) {
        headers['token'] = `${authProvider.accessToken}`;
    }
    return headers;
};

const handleResponse = async (response) => {
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Something went wrong');
    }
    return response.json();
};

export const getRequest = async (endpoint, params = {}, skipAuth = false) => {
    const url = new URL(`${BACKEND_URL}${endpoint}`);

    Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

    const response = await fetch(url, {
        method: 'GET',
        headers: getHeaders(skipAuth),
    });

    return handleResponse(response);
};

export const postRequest = async (endpoint, data, skipAuth = false) => {
    const response = await fetch(`${BACKEND_URL}${endpoint}`, {
        method: 'POST',
        headers: getHeaders(skipAuth),
        body: JSON.stringify(data),
    });

    return handleResponse(response);
};

export const putRequest = async (endpoint, data, skipAuth = false) => {
    const response = await fetch(`${BACKEND_URL}${endpoint}`, {
        method: 'PUT',
        headers: getHeaders(skipAuth),
        body: JSON.stringify(data),
    });

    return handleResponse(response);
};

export const deleteRequest = async (endpoint, skipAuth = false) => {
    const response = await fetch(`${BACKEND_URL}${endpoint}`, {
        method: 'DELETE',
        headers: getHeaders(skipAuth),
    });

    return handleResponse(response);
};

const api = {
    getRequest,
    postRequest,
    putRequest,
    deleteRequest,
}

export default api;
