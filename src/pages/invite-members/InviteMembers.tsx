import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/forms';
import { ReactComponent as Logo } from 'assets/images/logo_image.svg';
import styles from './InviteMembers.module.scss';
import InviteMembersForm from './InviteMembersForm/InviteMembersForm';
import { useInviteMembers } from './useInviteMembers';
import { toast } from 'react-toastify';
import classNames from 'classnames';

const InviteMembers = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useInviteMembers();
  const [isEmailsValid, setIsEmailsValid] = useState<boolean>(false);
  const [parsedEmails, setParsedEmails] = useState<string[]>([]);

  const handleSendInvitationsClick = () => {
    mutateAsync({ emails: parsedEmails })
      .then(() => {
        toast.success('Invitations sent successfully');
        navigate('/team-view');
      })
      .catch((e) => {
        console.log(e);
        toast.error('Failed to send invitations');
      });
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <Button
          className={styles.signOutButton}
          text="Sign out"
          onClick={() => navigate('/signup')}
          type="tertiary"
        >
          Sign out
        </Button>
        <div className={styles.logo}>
          <Logo />
        </div>
      </div>
      <div className={styles.mainContainer}>
        <h2>Invite members</h2>
        <p className={classNames(styles.text, 't-body2')}>
          [Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.]
        </p>
        <InviteMembersForm
          onEmailsChange={(valid, emails) => {
            setIsEmailsValid(valid);
            setParsedEmails(emails);
          }}
        />
      </div>
      <div className={styles.footer}>
        <div className={styles.footerContainer}>
          <Button
            type="tertiary"
            size="large"
            onClick={() => navigate('/team-view')}
          >
            Skip this step
          </Button>
          <Button
            type="primary"
            disabled={!isEmailsValid}
            size="large"
            onClick={() => handleSendInvitationsClick()}
          >
            {/* TODO: Implement isLoading for a Button */}
            <span className="t-subheader1">
              {isPending ? 'Sending...' : 'Send invitations'}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InviteMembers;
