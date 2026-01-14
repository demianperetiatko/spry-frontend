import React from 'react';
import styles from './AgendaReadinessSceleton.module.scss';

const MeetingSlotSkeleton = () => (
  <div className={styles.meetingSlot}>
    <div className={styles.meetingInfo}>
      <div className={styles.meetingName} />
      <div className={styles.meetingContent}>
        <div className={styles.meetingMeta} />
        <div className={styles.meetingAvatars}>
          {Array(3)
            .fill(null)
            .map((_, i) => (
              <div key={i} className={styles.avatar} />
            ))}
        </div>
      </div>
    </div>
    <div className={styles.meetingAction} />
  </div>
);

const AgendaReadinessSceleton = () => {
  return (
    <>
      <div className={styles.periodSection}>
        <div className={styles.weekLabel} />
        <div className={styles.weekContent}>
          <MeetingSlotSkeleton />
          <MeetingSlotSkeleton />
          <MeetingSlotSkeleton />
        </div>
      </div>
    </>
  );
};

export default AgendaReadinessSceleton;
