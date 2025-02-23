import React from 'react';
import { ButtonWithDropDown } from 'components/forms';
import { AgendaTemplate } from 'globals/services/agendaService';
import { useAddEditTemplateDialog } from '../../AddEditTemplateDialog/AddEditTemplateDialog';
import { toast } from 'react-toastify';
import useAgenda from 'globals/hooks/useAgenda';
import styles from './Item.module.scss';
import { useConfirmDialog } from 'components/index';

type ItemProps = {
  template: AgendaTemplate;
};

const Item = ({ template }: ItemProps): JSX.Element => {
  const { updateTemplate, deleteTemplate } = useAgenda();

  const { modal: editTemplateDialog, invoke: showEditTemplateDialog } =
    useAddEditTemplateDialog();
  const { modal: deleteTemplateDialog, invoke: showDeleteTemplateDialog } =
    useDeleteTemplateDialog(template);

  const options = [
    { value: 'edit', label: 'Edit' },
    { value: 'delete', label: 'Delete' },
  ];

  const handleEdit = async () => {
    const formValues = await showEditTemplateDialog({ template });
    if (formValues) {
      updateTemplate
        .mutateAsync({
          id: template.id,
          template: {
            title: formValues.title,
            description: formValues.description,
          },
        })
        .then(() => {
          toast.success('Template updated successfully');
        })
        .catch(() => {
          toast.error('Failed to update template');
        });
    }
  };

  const handleDelete = async () => {
    const confirmed = await showDeleteTemplateDialog();
    if (confirmed) {
      deleteTemplate
        .mutateAsync(template.id)
        .then(() => {
          toast.success('Template deleted successfully');
        })
        .catch(() => {
          toast.error('Failed to delete template');
        });
    }
  };

  const handleChange = (value: string) => {
    if (value === 'edit') {
      handleEdit();
    }
    if (value === 'delete') {
      handleDelete();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.name}>
        <span>{template.title}</span>
        <div className={styles.dropdown}>
          <ButtonWithDropDown
            icon="RiMore2Line"
            variant="secondary"
            size="small"
            options={options}
            onSelect={handleChange}
          />
        </div>
      </div>
      <div className={styles.description}>
        <span dangerouslySetInnerHTML={{ __html: template.description }} />
      </div>
      {editTemplateDialog}
      {deleteTemplateDialog}
    </div>
  );
};

export default Item;

const useDeleteTemplateDialog = (template) => {
  return useConfirmDialog({
    title: 'Delete agenda template',
    content: `Are you sure you want to delete template
    ${template.title}? This action cannot be undone.`,
    confirmButtonText: 'Delete',
    cancelButtonText: 'Cancel',
  });
};
