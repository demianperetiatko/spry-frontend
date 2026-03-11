import { useMutation } from '@tanstack/react-query';
import { feedbackService } from '../services/feedbackService';

export default function useFeedback() {
  const { mutateAsync: sendFeedback, isPending: isSending } = useMutation({
    mutationFn: feedbackService.sendFeedback,
  });

  return {
    sendFeedback,
    isSending,
  };
}
