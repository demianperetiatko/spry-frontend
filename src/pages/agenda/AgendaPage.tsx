import React from 'react';
import { Button, Loading } from 'components/forms';
import ItemList from './Template/ItemList/ItemList';
import Banner from './Banner/Banner';
import useAgenda from 'globals/hooks/useAgenda';
import { useAddEditTemplateDialog } from './AddEditTemplateDialog/AddEditTemplateDialog';
import { toast } from 'react-toastify';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';

import styles from './AgendaPage.module.scss';

const AgendaPage = (): JSX.Element => {
  const { templates, createTemplate } = useAgenda();
  const { modal: addTemplateDialog, invoke: showAddTemplateDialog } =
    useAddEditTemplateDialog();

  const handleCreateTemplate = async () => {
    const result = await showAddTemplateDialog({});
    if (result) {
      createTemplate
        .mutateAsync(result)
        .then(() => {
          toast.success('Template created successfully');
        })
        .catch(() => {
          toast.error('Failed to create template');
        });
    }
  };

  return (
    <>
      <PageHeader
        title="Agenda"
        actions={
          <>
            <Button variant="tertiary" onClick={() => {}}>
              How it works?
            </Button>
            <Button
              icon="RiAddLine"
              variant="primary"
              onClick={handleCreateTemplate}
            />
          </>
        }
      ></PageHeader>
      <Banner />
      <PageContainer>
        <Loading isLoading={templates.isLoading} overlay={true} />
        <div>
          <ItemList onCreateClick={handleCreateTemplate} />
        </div>
      </PageContainer>
      {addTemplateDialog}
    </>
  );
};

export default AgendaPage;
