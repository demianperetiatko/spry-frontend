import React, { useState } from 'react';
import { Dialog } from 'components';
import { Button } from 'components/forms';
import { useForm } from 'react-hook-form';
import {
  FeedbackDialogForm,
  FeedbackDialogFormValues,
} from './FeedbackDialogForm';
import { useContent } from '../../../globals/hooks';

type FeedbackDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (feedback: string) => Promise<void>;
  title?: string;
  subtitle?: string;
  submitButtonText?: string;
};

export function FeedbackDialog({
  isOpen,
  onClose,
  onSubmit,
  title = '',
  subtitle = '',
  submitButtonText = '',
}: FeedbackDialogProps) {
  const { getContent } = useContent();
  const [isLoading, setIsLoading] = useState(false);
  const formData = useForm<FeedbackDialogFormValues>({
    defaultValues: {
      message: '',
    },
  });
  const { handleSubmit, reset } = formData;

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleCreate = () => {
    handleSubmit(async (values) => {
      setIsLoading(true);
      try {
        await onSubmit(values.message);
        reset();
      } finally {
        setIsLoading(false);
      }
    })();
  };

  return (
    <Dialog
      isOpen={isOpen}
      width="480px"
      title={title}
      onDismiss={handleClose}
      contentBorderBottom={false}
      contentClassName="pt-0 pb-0"
      dialogActions={
        <>
          <Button
            variant="secondary"
            onClick={handleClose}
            disabled={isLoading}
          >
            {getContent('common.form.actions.cancel')}
          </Button>
          <Button
            variant="primary"
            onClick={handleCreate}
            isLoading={isLoading}
            loadingText={getContent('common.form.actions.submitting')}
          >
            {submitButtonText}
          </Button>
        </>
      }
    >
      <FeedbackDialogForm formData={formData} subtitle={subtitle} />
    </Dialog>
  );
}
