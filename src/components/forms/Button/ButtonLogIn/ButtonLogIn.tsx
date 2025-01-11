import React from 'react';
import styles from './ButtonLogIn.module.scss';
import LoginButton from 'assets/images/button/button.svg';

const ButtonLogIn = ({ onClick }) => {
  return (
    <img
      src={LoginButton}
      alt="Login"
      onClick={onClick}
      className={styles.chromeLogin}
    />
  );
};

export default ButtonLogIn;
