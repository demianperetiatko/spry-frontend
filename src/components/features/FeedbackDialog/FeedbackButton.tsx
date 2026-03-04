import React from 'react';
import { Button } from 'components/forms';
import { toast } from 'react-toastify';
import { useFeedbackDialog } from './useFeedbackDialog';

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
  const mockSubmitFeedback = async (feedback: string) => {
    try {
      console.log('Feedback submitted:', feedback);
      await new Promise<void>((resolve) => setTimeout(resolve, 800));
      toast.success('Feedback submitted successfully');
    } catch (error) {
      toast.error('Failed to submit feedback');
      throw error;
    }
  };

  const { modal, invoke: showFeedbackModal } =
    useFeedbackDialog(mockSubmitFeedback);

  const handleOpenFeedback = async () => {
    try {
      await showFeedbackModal({});
    } catch (e) {
      console.log('Feedback dialog closed');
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
