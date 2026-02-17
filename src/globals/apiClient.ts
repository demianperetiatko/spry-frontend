import axios, { AxiosError } from 'axios';

const getBaseUrl = () => {
  const env = import.meta.env.VITE_APP_ENV;

  if (env === 'production') {
    return 'https://api.spryplan.com';
  }

  if (env === 'dev') {
    return 'https://dev-api.spryplan.com';
  }

  return 'http://localhost:8000';
};

const apiClient = axios.create({
  baseURL: getBaseUrl(),
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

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

  if (status === 401) {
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
