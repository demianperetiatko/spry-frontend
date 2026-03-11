import React from 'react';
import { usePromiseModal } from '@prezly/react-promise-modal';
import { FeedbackDialog } from './FeedbackDialog';

type FeedbackDialogOptions = {
  title?: string;
  subtitle?: string;
  submitButtonText?: string;
};

export const useFeedbackDialog = (
  saveFn: (feedback: string) => Promise<void>,
) => {
  return usePromiseModal<string, FeedbackDialogOptions>(
    ({ show, onDismiss, onSubmit, title, subtitle, submitButtonText }) => {
      return (
        <FeedbackDialog
          isOpen={show}
          onClose={onDismiss}
          title={title}
          subtitle={subtitle}
          submitButtonText={submitButtonText}
          onSubmit={async (feedback) => {
            await saveFn(feedback);
            onSubmit(feedback);
          }}
        />
      );
    },
  );
};
