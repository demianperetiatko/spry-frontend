import { useCallback, useEffect, useRef, useState } from 'react';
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
    isCompleted?: boolean;
  },
) => {
  const toastIdRef = useRef<string | number | null>(null);
  const timersRef = useRef<number[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isToastActive, setIsToastActive] = useState<boolean>(false);

  const isFinalStep = useCallback(
    (stepIndex: number) => stepIndex === toasts.length - 1,
    [toasts.length],
  );

  const getAutoCloseValue = useCallback(
    (stepIndex: number) =>
      isFinalStep(stepIndex) ? (options?.autoClose ?? false) : false,
    [options?.autoClose, isFinalStep],
  );

  const clearToasts = useCallback(() => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current = [];

    if (toastIdRef.current !== null) {
      toast.dismiss(toastIdRef.current);
      toastIdRef.current = null;
    }

    setCurrentStep(0);
    setIsToastActive(false);
  }, []);

  useEffect(() => {
    return clearToasts;
  }, [clearToasts]);

  const updateOrCreateToast = useCallback(
    (stepIndex: number) => {
      const currentToast = toasts[stepIndex];
      const autoClose = getAutoCloseValue(stepIndex);

      if (toastIdRef.current !== null) {
        toast.update(toastIdRef.current, {
          render: currentToast.text,
          type: currentToast.type,
          autoClose,
        });
      } else {
        toastIdRef.current = toast(currentToast.text, {
          type: currentToast.type,
          autoClose,
          closeOnClick: false,
          className: 'Toastify__toast-container--updating',
        });
      }

      setIsToastActive(true);
    },
    [toasts, getAutoCloseValue],
  );

  const scheduleNextToasts = useCallback(
    (startIndex: number) => {
      if (startIndex >= toasts.length - 1) return [];

      let accumulatedDelay = 0;

      return toasts.slice(startIndex + 1).map((toastConfig, index) => {
        const previousToast =
          index === 0 ? toasts[startIndex] : toasts[startIndex + index];
        const delayDifference = toastConfig.delay - previousToast.delay;
        accumulatedDelay += delayDifference;

        return window.setTimeout(
          () => {
            if (toastIdRef.current !== null) {
              const currentIndex = startIndex + index + 1;
              setCurrentStep(currentIndex);

              toast.update(toastIdRef.current, {
                render: toastConfig.text,
                type: toastConfig.type,
                autoClose: getAutoCloseValue(currentIndex),
              });
            }
          },
          Math.max(0, accumulatedDelay),
        );
      });
    },
    [toasts, getAutoCloseValue],
  );

  const goToStep = useCallback(
    (stepIndex: number) => {
      timersRef.current.forEach((timer) => clearTimeout(timer));
      timersRef.current = [];

      setCurrentStep(stepIndex);

      updateOrCreateToast(stepIndex);

      if (!isFinalStep(stepIndex)) {
        timersRef.current = scheduleNextToasts(stepIndex);
      }
    },
    [updateOrCreateToast, scheduleNextToasts, isFinalStep],
  );

  useEffect(() => {
    const shouldSkipToFinal =
      options?.isCompleted && isToastActive && currentStep < toasts.length - 1;

    if (shouldSkipToFinal) {
      goToStep(toasts.length - 1);
    }
  }, [
    options?.isCompleted,
    isToastActive,
    currentStep,
    toasts.length,
    goToStep,
  ]);

  const showToasts = useCallback(
    (skipToStep = 0) => {
      if (!toasts.length) return;

      clearToasts();
      goToStep(skipToStep);
    },
    [toasts.length, clearToasts, goToStep],
  );

  return {
    showToasts,
    goToStep,
    clearToasts,
    getCurrentStep: () => currentStep,
  };
};
