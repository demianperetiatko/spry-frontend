import React from 'react';
import { Outlet } from 'react-router-dom';
import { Heading2 } from 'styles/Typography';
import { Button, Loading } from 'components/forms';
import ItemList from './Template/ItemList/ItemList';
import Banner from './Banner/Banner';
import useAgenda from 'globals/hooks/useAgenda';
import { useAddEditTemplateDialog } from './AddEditTemplateDialog/AddEditTemplateDialog';
import { toast } from 'react-toastify';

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
    <div className={styles.container}>
      <Loading isLoading={templates.isLoading} overlay={true} />
      <div className={styles.content}>
        <div className={styles.header}>
          <Heading2>Agenda</Heading2>
          <div className={styles.links}>
            <Button variant="tertiary" onClick={() => {}}>
              How it works?
            </Button>
            <Button
              icon="RiAddLine"
              variant="primary"
              onClick={handleCreateTemplate}
            />
          </div>
        </div>
        <div>
          <Banner />
          <div className={styles.main}>
            <ItemList onCreateClick={handleCreateTemplate} />
          </div>
        </div>
      </div>
      <Outlet />
      {addTemplateDialog}
    </div>
  );
};

export default AgendaPage;
