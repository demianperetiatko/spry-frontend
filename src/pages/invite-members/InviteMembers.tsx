import { Button } from '../../components/forms';
import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import Input from '../../components/forms/Input/Input';
import { ReactComponent as Logo } from 'assets/images/logo_image.svg';
import styles from './InviteMembers.module.scss';
import classNames from 'classnames';
import { useInviteMembers } from './useInviteMembers';

const InviteMembers = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending, error } = useInviteMembers();

  const handleSendInvitationsClick = () => {
    // mutateAsync({ emails: 'test' }).then(() => {
    //   console.log('Invitations sent');
    // });
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <Button
          className={styles.signOutButton}
          text="Sign out"
          onClick={() => navigate('/signup')}
          type="tertiary"
        />
        <div className={styles.logo}>
          <Logo />
        </div>
      </div>
      <div className={styles.mainContainer}>
        <h2>Invite members</h2>
        <p className={classNames(styles.text, 't-body2')}>
          [Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut eni...]
        </p>
        <div className={styles.emailsContainer}>
          <Button icon="RiAddLine" text="Add" type="secondary" size="medium" />
          <Input
            // value={item.value}
            size="small"
            label={'Email'}
            placeholder="Enter emails"
          />
        </div>
      </div>
      <div className={styles.footer}>
        <div className={styles.footerContainer}>
          <Button text="Skip this step" type="tertiary" size="large" />
          <Button
            text="Send invitations"
            type="primary"
            size="large"
            onClick={() => handleSendInvitationsClick()}
          />
        </div>
      </div>
    </div>
  );
};

export default InviteMembers;
