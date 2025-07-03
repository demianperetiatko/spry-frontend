import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';

export type ToastConfig = {
  text: string;
  type: 'info' | 'success' | 'warning' | 'error';
  delay: number;
};

const defaultSequenceToasts: ToastConfig[] = [
  {
    text: 'Refreshing data... This may take a few seconds.',
    type: 'info',
    delay: 0,
  },
  {
    text: 'Updating insights… Please wait.',
    type: 'info',
    delay: 1500,
  },
];

const defaultCompletionToast: ToastConfig = {
  text: 'Data refreshed',
  type: 'success',
  delay: 0,
};

export const useUpdatingToastSequentially = (
  isCompleted: boolean,
  options?: {
    sequenceToasts?: ToastConfig[];
    completionToast?: ToastConfig;
    autoClose?: number | false | null;
  },
) => {
  const sequenceToasts = options?.sequenceToasts ?? defaultSequenceToasts;
  const completionToast = options?.completionToast ?? defaultCompletionToast;
  const autoClose = options?.autoClose ?? 1500;

  const toastIdRef = useRef<string | number | null>(null);
  const timersRef = useRef<number[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isToastActive, setIsToastActive] = useState<boolean>(false);

  const allToasts = useMemo(
    () => [...sequenceToasts, completionToast],
    [sequenceToasts, completionToast],
  );
  const finalStepIndex = allToasts.length - 1;

  const isFinalStep = useCallback(
    (stepIndex: number) => stepIndex === finalStepIndex,
    [finalStepIndex],
  );

  const getAutoCloseValue = useCallback(
    (stepIndex: number) => (isFinalStep(stepIndex) ? autoClose : false),
    [autoClose, isFinalStep],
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
      const currentToast = allToasts[stepIndex];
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
        });
      }

      setIsToastActive(true);
    },
    [allToasts, getAutoCloseValue],
  );

  const scheduleNextToasts = useCallback(
    (startIndex: number) => {
      const remainingSequenceToasts = sequenceToasts.slice(startIndex + 1);
      if (remainingSequenceToasts.length === 0) return [];

      let accumulatedDelay = 0;

      return remainingSequenceToasts.map((toastConfig, index) => {
        const previousToast =
          index === 0
            ? sequenceToasts[startIndex]
            : sequenceToasts[startIndex + index];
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
    [sequenceToasts, getAutoCloseValue],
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
      isCompleted && isToastActive && currentStep < allToasts.length - 1;

    if (shouldSkipToFinal) {
      goToStep(allToasts.length - 1);
    }
  }, [isCompleted, isToastActive, currentStep, allToasts.length, goToStep]);

  const showToasts = useCallback(
    (skipToStep = 0) => {
      if (!allToasts.length) return;

      clearToasts();
      goToStep(skipToStep);
    },
    [allToasts.length, clearToasts, goToStep],
  );

  return {
    showToasts,
    goToStep,
    clearToasts,
    getCurrentStep: () => currentStep,
  };
};
