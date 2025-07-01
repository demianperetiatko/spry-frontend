import React, { useState } from 'react';
import classNames from 'classnames';
import { Outlet } from 'react-router-dom';
import { RiArrowLeftLine, RiArrowRightLine } from '@remixicon/react';
import ToastNotifications from 'components/ToastNotifications/ToastNotifications';

import styles from './LogInLayout.module.scss';

const commentsData = [
  {
    bigText: '$37B',
    text: 'approximate cost that companies spend on meetings annually.',
    link: 'https://hbr.org/2018/02/how-to-fix-the-most-soul-crushing-meetings',
    name: 'Harvard Business Review',
  },
  {
    bigText: '252%',
    text: 'increase in meeting time for the typical employee since February 2020',
    link: 'https://www.microsoft.com/en-us/worklab/work-trend-index/great-expectations-making-hybrid-work-work',
    name: 'Microsoft report',
  },
  {
    bigText: '$25000',
    text: 'costs of the meeting time per employee, annually.',
    link: 'https://www.nytimes.com/2023/04/07/business/office-meetings-time.html',
    name: 'NY Times',
  },
];

const LogInLayout = (): JSX.Element => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const handleRightClick = () => {
    setCurrentIndex((prevState) => (prevState + 1) % commentsData.length);
  };

  const handleLeftClick = () => {
    setCurrentIndex(
      (prevState) =>
        (prevState - 1 + commentsData.length) % commentsData.length,
    );
  };

  return (
    <div className={styles.mainContainer}>
      <div className={styles.leftBox}>
        <div className={styles.contentContainer}>
          <div className={classNames(styles.ellipse, styles.ellipseTop)} />
          <div className={styles.leftButton} onClick={handleLeftClick}>
            <RiArrowLeftLine size={18} />
          </div>
          <div className={styles.commentsContainer}>
            <div className={styles.bigText}>
              {commentsData[currentIndex].bigText}
            </div>
            <div className={styles.text}>{commentsData[currentIndex].text}</div>
            <a
              className={classNames(styles.linkWithIcon, styles.link)}
              href={commentsData[currentIndex].link}
              target="_blank"
              rel="noreferrer"
            >
              {commentsData[currentIndex].name}
              <RiArrowRightLine size={18} />
            </a>
          </div>
          <div className={styles.rightButton} onClick={handleRightClick}>
            <RiArrowRightLine size={18} />
          </div>
          <div className={classNames(styles.ellipse, styles.ellipseBottom)} />
        </div>
      </div>
      <div className={styles.rightBox}>
        <Outlet />
      </div>
      <ToastNotifications />
    </div>
  );
};

export default LogInLayout;
