import React from 'react';
import { Button } from 'components/forms';
import Dialog, { DialogProps } from './Dialog';
import { usePromiseModal } from '@prezly/react-promise-modal';
import styles from './Dialog.module.scss';

type ConfirmDialogProps = Omit<DialogProps, 'dialogActions'> & {
  onConfirm: () => void;
  confirmButtonText?: string;
  cancelButtonText?: string;
};

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  onConfirm,
  confirmButtonText = 'Confirm',
  cancelButtonText = 'Cancel',
  width = '400px',
  ...props
}) => {
  return (
    <Dialog
      {...props}
      width={width}
      contentClassName={styles.confirmContent}
      dialogActions={
        <>
          <Button variant="tertiary" onClick={props.onDismiss}>
            {cancelButtonText}
          </Button>
          <Button variant="dark" onClick={onConfirm}>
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
