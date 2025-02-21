import React, { useEffect, useRef } from 'react';
import { Dialog } from 'components';
import { Button, FieldWrapper, Input } from 'components/forms';
import { usePromiseModal } from '@prezly/react-promise-modal';
import { Controller, useForm } from 'react-hook-form';
import { LinkData } from '../../EditorHelpers';

import styles from './EditLinkDialog.module.scss';

export type EditLinkFormValues = {
  text: string;
  url: string;
};

type EditLinkDialogProps = {
  isOpen: boolean;
  initialValues: EditLinkFormValues;
  title?: string;
  onClose: () => void;
  onSubmit: (values: EditLinkFormValues) => void;
};

export function EditLinkDialog({
  initialValues,
  isOpen,
  title = '',
  onClose,
  onSubmit,
}: EditLinkDialogProps) {
  const textInputRef = useRef<HTMLInputElement>(null);
  const urlInputRef = useRef<HTMLInputElement>(null);
  const isNewLink = !initialValues.text;

  const { handleSubmit, control } = useForm<EditLinkFormValues>({
    defaultValues: {
      text: initialValues.text,
      url: initialValues.url,
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (isNewLink) {
        textInputRef.current?.focus();
      } else {
        urlInputRef.current?.focus();
      }
    }
  }, [isOpen, isNewLink]);

  const dialogActions = (
    <>
      <Button variant="secondary" onClick={onClose}>
        Cancel
      </Button>
      <Button variant="primary" onClick={handleSubmit(onSubmit)}>
        Apply
      </Button>
    </>
  );

  return (
    <Dialog
      isOpen={isOpen}
      width="500px"
      title={title}
      onDismiss={onClose}
      dialogActions={dialogActions}
    >
      <form className={styles.form}>
        <Controller
          control={control}
          name="text"
          rules={{ required: 'This field can’t be empty' }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <FieldWrapper label="Text" errorMessage={error?.message}>
              <Input
                type="text"
                value={value}
                onChange={onChange}
                placeholder="Enter link text"
                ref={textInputRef}
              />
            </FieldWrapper>
          )}
        />
        <Controller
          control={control}
          name="url"
          rules={{
            required: 'This field can’t be empty',
            pattern: {
              value: /^https?:\/\/.+/,
              message:
                'Please enter a valid URL starting with http:// or https://',
            },
          }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <FieldWrapper label="Link" errorMessage={error?.message}>
              <Input
                type="text"
                value={value}
                onChange={onChange}
                placeholder="Enter URL"
                ref={urlInputRef}
              />
            </FieldWrapper>
          )}
        />
      </form>
    </Dialog>
  );
}

export const useEditLinkDialog = () => {
  return usePromiseModal<EditLinkFormValues, LinkData>(
    ({ show, onDismiss, onSubmit, title, ...initialValues }) => (
      <EditLinkDialog
        isOpen={show}
        initialValues={initialValues}
        title={title}
        onClose={onDismiss}
        onSubmit={onSubmit}
      />
    ),
  );
};
