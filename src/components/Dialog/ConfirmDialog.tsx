import React from 'react';
import { Button } from 'components/ui/button';
import Dialog, { DialogProps } from './Dialog';
import { usePromiseModal } from '@prezly/react-promise-modal';

type ConfirmDialogProps = Omit<DialogProps, 'dialogActions'> & {
  onConfirm: () => void;
  confirmButtonText?: string;
  cancelButtonText?: string;
};

export const ConfirmDialog = ({
  onConfirm,
  confirmButtonText = 'Confirm',
  cancelButtonText = 'Cancel',
  width = '400px',
  ...props
}: ConfirmDialogProps) => {
  return (
    <Dialog
      {...props}
      width={width}
      contentClassName="t-body2 text-neutral-60 pb-2 pt-0"
      dialogActions={
        <>
          <Button
            variant="secondary"
            onClick={props.onDismiss}
            className="text-neutral-70"
          >
            {cancelButtonText}
          </Button>
          <Button variant="dark" onClick={onConfirm} className="px-6">
            {confirmButtonText}
          </Button>
        </>
      }
    />
  );
};

// use modal as a hook (returns a promise)
type UseConformDialogOptions = {
  title: string;
  content: React.ReactNode;
  confirmButtonText?: string;
  cancelButtonText?: string;
};

export const useConfirmDialog = ({
  title,
  content,
  confirmButtonText,
  cancelButtonText,
}: UseConformDialogOptions) => {
  return usePromiseModal(({ show, onSubmit, onDismiss }) => (
    <ConfirmDialog
      isOpen={show}
      title={title}
      onDismiss={onDismiss}
      onConfirm={() => onSubmit(true)}
      confirmButtonText={confirmButtonText}
      cancelButtonText={cancelButtonText}
    >
      {content}
    </ConfirmDialog>
  ));
};
