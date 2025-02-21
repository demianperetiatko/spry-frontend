import React, { useEffect } from 'react';
import styles from './InfosContainer.module.scss';

type InfosContainerProps = {
  selMember: string;
  startDate: string;
  endDate: string;
  typeView: string;
};

const InfosContainer = ({
  selMember,
  startDate,
  endDate,
  typeView,
}: InfosContainerProps) => {
  useEffect(() => {
    if (selMember && startDate && endDate && typeView) {
      console.log(1);
    }
  }, [selMember, startDate, endDate, typeView]);

  return (
    <div className={styles.gridContainer}>
      {[...Array(5)].map((_, index) => (
        <div key={index} className={styles.styledContainer} />
      ))}
    </div>
  );
};

export default InfosContainer;
