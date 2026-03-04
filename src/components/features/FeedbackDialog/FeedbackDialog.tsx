import React, { useState } from 'react';
import { Dialog } from 'components';
import { Button } from 'components/forms';
import { useForm } from 'react-hook-form';
import dialogStyles from 'components/Dialog/Dialog.module.scss';
import {
  FeedbackDialogForm,
  FeedbackDialogFormValues,
} from './FeedbackDialogForm';
import classNames from 'classnames';
import { useContent } from '../../../globals/hooks/useContent';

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
      feedback: '',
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
        await onSubmit(values.feedback);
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
      contentClassName={classNames(
        dialogStyles.noPaddingTop,
        dialogStyles.noPaddingBottom,
      )}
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
