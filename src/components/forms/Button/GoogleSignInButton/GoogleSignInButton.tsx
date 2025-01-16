import React from 'react';
import styles from './GoogleSignInButton.module.scss';
import { Icon } from 'components/forms';

const GoogleSignInButton = ({ onClick }) => {
  return (
    <button type="button" className={styles.button} onClick={onClick}>
      <Icon name="google-color" size={18} />
      <span className={styles.text}>Continue with Google</span>
    </button>
  );
};

export default GoogleSignInButton;
