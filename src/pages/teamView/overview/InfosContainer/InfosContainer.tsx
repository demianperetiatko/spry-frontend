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
      console.log('Changed props for InfosContainer');
      console.table({
        'Selected Member': selMember,
        'Start Date': startDate,
        'End Date': endDate,
        'View Type': typeView,
      });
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
