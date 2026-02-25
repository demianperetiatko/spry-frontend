import React from 'react';
import styles from './ProductivityDistribution.module.scss';

const ProductivityDistributionSceleton = () => {
  return (
    <div className={styles.distributionSkeleton}>
      <div className={styles.skeletonBar}>
        <div className={styles.skeletonLabel} />
        <div className={styles.skeletonChart} />
      </div>
      <div className={styles.skeletonBar}>
        <div className={styles.skeletonLabel} />
        <div className={styles.skeletonChart} />
      </div>
      <div className={styles.skeletonBar}>
        <div className={styles.skeletonLabel} />
        <div className={styles.skeletonChart} />
      </div>
    </div>
  );
};

export default ProductivityDistributionSceleton;
