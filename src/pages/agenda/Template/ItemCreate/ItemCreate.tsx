import React from 'react';
import { RiAddLine } from '@remixicon/react';

import styles from './ItemCreate.module.scss';

type ItemCreateProps = {
  onClick: () => void;
};

const ItemCreate = ({ onClick }: ItemCreateProps): JSX.Element => {
  return (
    <div className={styles.container} onClick={onClick}>
      <div className={styles.plus}>
        <RiAddLine />
      </div>
      <div className={styles.text}>Create new template</div>
    </div>
  );
};

export default ItemCreate;
