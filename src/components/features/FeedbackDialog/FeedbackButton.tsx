import React from 'react';
import { Button } from 'components/forms';
import { toast } from 'react-toastify';
import { useFeedbackDialog } from './useFeedbackDialog';
import { useContent } from 'globals/hooks/useContent';
import useFeedback from 'globals/hooks/useFeedback';

type FeedbackButtonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'tertiary';
};

export const FeedbackButton: React.FC<FeedbackButtonProps> = ({
  children,
  className,
  variant = 'tertiary',
}) => {
  const { getContent } = useContent();

  const { sendFeedback } = useFeedback();

  const handleSendFeedback = async (message: string) => {
    try {
      await sendFeedback(message);
      toast.success(
        getContent('common.form.toast_notifications.feedback.success'),
      );
    } catch (error) {
      console.error('Feedback submission error:', error);
      toast.error(getContent('common.form.toast_notifications.feedback.error'));
      throw error;
    }
  };

  const { modal, invoke: showFeedbackModal } =
    useFeedbackDialog(handleSendFeedback);

  const handleOpenFeedback = async () => {
    try {
      await showFeedbackModal({
        title: getContent('common.form.titles.feedback.default'),
        subtitle: getContent('common.form.titles.feedback.subtitle'),
        submitButtonText: getContent('common.form.actions.send'),
      });
    } catch (e) {
      console.info('Feedback dialog closed');
    }
  };

  return (
    <>
      <Button
        className={className}
        onClick={handleOpenFeedback}
        variant={variant}
      >
        {children}
      </Button>
      {modal}
    </>
  );
};
