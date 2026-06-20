import axios, { AxiosError } from 'axios';

declare module 'axios' {
  export interface AxiosRequestConfig {
    skipRedirect?: boolean;
  }
}

const getBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  const env = import.meta.env.VITE_APP_ENV;

  if (env === 'production') {
    return 'https://api.spryplan.com';
  }

  if (env === 'dev') {
    return 'https://dev-api.spryplan.com';
  }

  return 'http://localhost:8000';
};

const demoHeaders =
  import.meta.env.VITE_MOCK_AUTH === 'true'
    ? { 'X-Demo-Key': 'spry-demo-2024' }
    : {};

const apiClient = axios.create({
  baseURL: getBaseUrl(),
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    ...demoHeaders,
  },
});

let _selectedOrganizationId: string | undefined =
  (sessionStorage.getItem('selected_organization_id') as string | undefined) ??
  undefined;

export const getGlobalOrganizationId = (): string | undefined =>
  _selectedOrganizationId || undefined;

export const setGlobalOrganizationId = (id: string | undefined) => {
  _selectedOrganizationId = id;
  if (id) {
    sessionStorage.setItem('selected_organization_id', id);
  } else {
    sessionStorage.removeItem('selected_organization_id');
  }
};

type CustomErrorType = {
  detail: Array<{
    loc: [string];
    msg: string;
    type: string;
  }>;
};

export type DetailedErrors = {
  status: number;
  errors: Record<string, string>;
};

apiClient.interceptors.response.use(null, (error: AxiosError) => {
  const status = error.response?.status;
  const skipRedirect = error.config?.skipRedirect;

  if (status === 401 && !skipRedirect) {
    // In dev/mock mode, don't redirect on 401
    if (import.meta.env.VITE_MOCK_AUTH === 'true') {
      return Promise.reject({ ...error, cancelled: true });
    }

    const publicPaths = ['/login', '/signup'];
    const isPublicPath = publicPaths.some((path) =>
      window.location.pathname.startsWith(path),
    );

    if (!isPublicPath) {
      window.location.href = '/login';
    }
    return Promise.reject({ ...error, cancelled: true });
  }

  if (status === 422) {
    const errData = error.response?.data as CustomErrorType;
    const errors = errData.detail.reduce<Record<string, string>>(
      (acc, curr) => {
        const key = curr.loc.slice(1).join('.');
        acc[key] = curr.msg;
        return acc;
      },
      {},
    );

    return Promise.reject({ status: error.status, errors });
  }

  return Promise.reject(error);
});

export default apiClient;
