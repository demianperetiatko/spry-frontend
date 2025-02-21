import React, { useState } from 'react';
import { Button } from 'components/forms';
import styles from './Banner.module.scss';

const Banner = (): JSX.Element | null => {
  const [showBanner, setShowBanner] = useState(true);

  const handleNavigateToLink = () => {
    window.open(
      'https://chromewebstore.google.com/detail/spry-plan-meeting-cost-ca/kioknbjoaogjjfmbbiafkagepdhhfjje',
      '_blank',
      'noopener,noreferrer',
    );
  };

  if (!showBanner) return null;

  return (
    <div className={styles.container}>
      <div className={styles.text}>
        <h2 className={styles.title}>Get full power of Spry Agenda</h2>
        <div className={styles.description}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam.
        </div>
      </div>
      <Button variant="dark" icon="RiChromeLine" onClick={handleNavigateToLink}>
        Get Chrome extension
      </Button>
      <Button
        variant="tertiary"
        icon="RiCloseLine"
        onClick={() => setShowBanner(false)}
      />
    </div>
  );
};

export default Banner;
