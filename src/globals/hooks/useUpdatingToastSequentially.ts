import { useCallback, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';

export type ToastConfig = {
  text: string;
  type: 'info' | 'success' | 'warning' | 'error';
  delay: number;
};

export const useUpdatingToastSequentially = (
  toasts: ToastConfig[],
  options?: {
    autoClose?: number | false | null;
  },
) => {
  const toastIdRef = useRef<string | number | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearToasts = useCallback(() => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current = [];

    if (toastIdRef.current !== null) {
      toast.dismiss(toastIdRef.current);
      toastIdRef.current = null;
    }
  }, []);

  useEffect(() => {
    return clearToasts;
  }, [clearToasts]);

  return {
    showToasts: () => {
      if (!toasts.length) return;

      toastIdRef.current = toast(toasts[0].text, {
        type: toasts[0].type,
        autoClose: options?.autoClose ?? false,
        closeOnClick: false,
      });

      timersRef.current = toasts.slice(1).map((toastConfig, index) => {
        return window.setTimeout(() => {
          if (toastIdRef.current !== null) {
            toast.update(toastIdRef.current, {
              render: toastConfig.text,
              type: toastConfig.type,
              autoClose:
                index === toasts.length - 2
                  ? (options?.autoClose ?? false)
                  : false,
            });
          }
        }, toastConfig.delay);
      });
    },
    clearToasts,
  };
};
