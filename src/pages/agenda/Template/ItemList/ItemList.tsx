import React from 'react';
import { useNavigate } from 'react-router-dom';
import { NoContentPanel } from 'components/features';
import Item from '../Item/Item';
import ItemCreate from '../ItemCreate/ItemCreate';
import useAgenda from 'globals/hooks/useAgenda';

import styles from './ItemList.module.scss';

type ItemListProps = {
  onCreateClick: () => void;
};

const ItemList = ({ onCreateClick }: ItemListProps): JSX.Element | null => {
  const navigate = useNavigate();
  const { templates } = useAgenda();

  if (templates.isPending) return null;

  return (
    <div className={styles.container}>
      {templates.data && templates.data.length > 0 ? (
        <>
          <div className={styles.name}>[Manage meeting agenda templates]</div>
          <div className={styles.agendas}>
            {templates.data.map((template) => (
              <Item key={template.id} template={template} />
            ))}
            <ItemCreate onClick={onCreateClick} />
          </div>
        </>
      ) : (
        <>
          <NoContentPanel
            title="You don't have any agenda templates created"
            subtitle="[Additional description]"
            buttonTitle="Create template"
            action={() => navigate(`/agenda/add`)}
          />
          <div className={styles.help}>
            You have 4 upcoming meetings without agenda
            <span className={styles.helpDescription}>
              [Additional description]
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export default ItemList;
