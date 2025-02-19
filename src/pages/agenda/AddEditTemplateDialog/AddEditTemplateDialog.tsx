import React from 'react';
import { Dialog } from 'components';
import { Input, Editor, Button, FieldWrapper } from 'components/forms';
import { usePromiseModal } from '@prezly/react-promise-modal';
import { AgendaTemplate } from 'globals/services/agendaService';
import { useForm, Controller } from 'react-hook-form';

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
    formState: { errors },
    reset,
  } = useForm<TemplateFormData>({
    defaultValues: {
      title: template?.title || '',
      description: template?.description || '',
    },
  });

  React.useEffect(() => {
    if (template) {
      reset({
        title: template.title,
        description: template.description,
      });
    }
  }, [template, reset]);

  const onSubmit = (data: TemplateFormData) => {
    onSave(data);
  };

  const dialogButtons = (
    <>
      <Button variant="secondary" onClick={onClose}>
        Cancel
      </Button>
      <Button onClick={handleSubmit(onSubmit)}>Save</Button>
    </>
  );

  return (
    <Dialog
      isOpen={isOpen}
      width="560px"
      title={template ? 'Edit agenda template' : 'Create agenda template'}
      onDismiss={onClose}
      dialogActions={dialogButtons}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <FieldWrapper label="Name" errorMessage={errors.title?.message}>
          <Input
            {...register('title', {
              required: 'Title is required',
            })}
          />
        </FieldWrapper>

        <Controller
          name="description"
          control={control}
          rules={{
            required: 'Content is required',
          }}
          render={({ field }) => (
            <Editor
              label="Content"
              value={field.value}
              onChange={field.onChange}
              errorMessage={errors.description?.message}
            />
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
