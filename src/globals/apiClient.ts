import axios from 'axios';

const getBaseUrl = () => {
  console.log(import.meta.env.REACT_APP_ENV);
  // if (import.meta.env.REACT_APP_ENV === 'production') {
  //   return 'https://api.spryplan.com';
  // }
  // return 'http://localhost:8000';
  return 'https://api.spryplan.com';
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

apiClient.interceptors.response.use(null, (error) => {
  // Do we need this?
  if (error.status === 422) {
    const errData = error.response?.data as CustomErrorType;
    const errors = errData.detail.reduce((acc, curr) => {
      const key = curr.loc.slice(1).join('.');
      acc[key] = curr.msg;
      return acc;
    }, {});

    return Promise.reject({ status: error.status, errors });
  }

  return Promise.reject(error);
});

export default apiClient;
