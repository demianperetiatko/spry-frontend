import React from 'react';
import { Dialog } from 'components';
import { Input, Editor, Button, FieldWrapper } from 'components/forms';
import { usePromiseModal } from '@prezly/react-promise-modal';
import { AgendaTemplate } from 'globals/services/agendaService';
import { useForm, Controller } from 'react-hook-form';

import styles from './AddEditTemplateDialog.module.scss';

type TemplateFormData = {
  title: string;
  description: string;
};

type AddEditTemplateDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: TemplateFormData) => void;
  template?: AgendaTemplate;
};

function AddEditTemplateDialog({
  isOpen,
  onClose,
  onSave,
  template,
}: AddEditTemplateDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TemplateFormData>({
    defaultValues: {
      title: template?.title || '',
      description: template?.description || '',
    },
  });

  const onSubmit = (data: TemplateFormData) => {
    onSave(data);
  };

  const dialogButtons = (
    <>
      <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
        Cancel
      </Button>
      <Button
        onClick={handleSubmit(onSubmit)}
        disabled={isSubmitting || Object.keys(errors).length > 0}
      >
        Save
      </Button>
    </>
  );

  const hasHtmlContent = (html: string): boolean => {
    const div = document.createElement('div');
    div.innerHTML = html;
    const hasContent = (div.textContent || '').trim().length > 0;
    div.remove();
    return hasContent;
  };

  return (
    <Dialog
      isOpen={isOpen}
      width="560px"
      title={template ? 'Edit agenda template' : 'Create agenda template'}
      onDismiss={onClose}
      dialogActions={dialogButtons}
      contentBorderBottom
    >
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <FieldWrapper
          label="Name"
          errorMessage={errors.title?.message}
          className={styles.nameField}
        >
          <Input
            placeholder="Enter"
            {...register('title', {
              validate: (value) =>
                value.trim().length > 0 || 'This field can’t be empty',
            })}
          />
        </FieldWrapper>

        <Controller
          name="description"
          control={control}
          rules={{
            validate: (value) =>
              hasHtmlContent(value) || 'This field can’t be empty ',
          }}
          render={({ field }) => (
            <FieldWrapper
              label="Content"
              errorMessage={errors.description?.message}
            >
              <Editor
                placeholder="Enter"
                value={field.value}
                onChange={field.onChange}
                isError={Boolean(errors.description)}
              />
            </FieldWrapper>
          )}
        />
      </form>
    </Dialog>
  );
}

export const useAddEditTemplateDialog = () => {
  return usePromiseModal<TemplateFormData, { template?: AgendaTemplate }>(
    ({ show, onSubmit, onDismiss, template }) => (
      <AddEditTemplateDialog
        isOpen={show}
        onClose={onDismiss}
        onSave={onSubmit}
        template={template}
      />
    ),
  );
};

export default AddEditTemplateDialog;
